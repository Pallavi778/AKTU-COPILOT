const Subject = require("../models/Subject");
const Pyq = require("../models/Pyq");
const { generateContent } = require("../services/aiService");
const { extractPDFText } = require("../utils/pdfExtractor");
// this extractpdf contains data present in our papers pdf

/*
|--------------------------------------------------------------------------
| NORMALIZE TEXT
|--------------------------------------------------------------------------
| Converts different ways of writing the same subject into a comparable
| format.
|
| Example:
| "Design & Analysis of Algorithms"
| "Design and Analysis Of Algorithm"
|
| become roughly:
| "design analysis algorithms"
|--------------------------------------------------------------------------
*/

const normalizeText = (text = "") => {
    return text
        .toString()
        .toLowerCase()
        .normalize("NFKD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/&/g, " and ")
        // agar kahi bhi & likha ho to use AND kr deta hai 
        .replace(/[^a-z0-9\s]/g, " ")
        // ^ means not , mtlb agar a-z0-9 iske alawa kuch bhi ho hello@world likha jaye galti se 
        // to use space bna do " " to hello world ho jayega  
        .replace(/\b(and|of|the|for|in|on|a|an)\b/g, " ")
        // This removes words that aren't useful for subject matching.
        // For example:
        // Design and Analysis of Algorithms
       // becomes approximately:
      // Design Analysis Algorithms
        .replace(/\s+/g, " ")
//         \s+
// Means:
// One or more whitespace characters.
        .trim();
      // ye aage aur peeche se white spaces hata deta hai 
};
const getWords = (text = "") => {
    return normalizeText(text)
        .split(" ")
        .filter(Boolean);
};
// .split do split hello world has 'hello' , 'world' and .filter boolean means if while split we 
// get space as there are many spaces then filter false values like space 

/*
|--------------------------------------------------------------------------
| CREATE ACRONYM
|--------------------------------------------------------------------------
|
| Design and Analysis of Algorithms
|        ↓
| DAA
|
|--------------------------------------------------------------------------
*/

const getAcronym = (text = "") => {
    return getWords(text)
        .map(word => word[0])
        .join("");
};
// ["design", "analysis", "algorithms"] .map(word => word[0]) do ["d", "a", "a"] then join Produces daa 

/*
|--------------------------------------------------------------------------
| LEVENSHTEIN DISTANCE
|--------------------------------------------------------------------------
| Used for small spelling differences.
|
| Example:
| algorithm
| algorithms
|
| are considered very similar.
|--------------------------------------------------------------------------
*/

const levenshteinDistance = (a = "", b = "") => {
    const matrix = Array.from(
        { length: a.length + 1 },
        () => Array(b.length + 1).fill(0)
    );
    for (let i = 0; i <= a.length; i++) {
        matrix[i][0] = i;
    }

    for (let j = 0; j <= b.length; j++) {
        matrix[0][j] = j;
    }

    for (let i = 1; i <= a.length; i++) {
        for (let j = 1; j <= b.length; j++) {

            const cost = a[i - 1] === b[j - 1] ? 0 : 1;

            matrix[i][j] = Math.min(
                matrix[i - 1][j] + 1,
                matrix[i][j - 1] + 1,
                matrix[i - 1][j - 1] + cost
            );
        }
    }

    return matrix[a.length][b.length];
};


/*
|--------------------------------------------------------------------------
| SIMILARITY SCORE
|--------------------------------------------------------------------------
*/

const similarity = (a = "", b = "") => {

    const first = normalizeText(a);
    const second = normalizeText(b);

    if (!first || !second) {
        return 0;
    }

    if (first === second) {
        return 1;
    }

    /*
    |--------------------------------------------------------------------------
    | Direct contains match
    |--------------------------------------------------------------------------
    */

    if (first.includes(second) || second.includes(first)) {
        return 0.95;
    }

    /*
    |--------------------------------------------------------------------------
    | Acronym match
    |--------------------------------------------------------------------------
    */

    const firstAcronym = getAcronym(a);
    const secondAcronym = getAcronym(b);

    if (
        first.length <= 6 &&
        first === secondAcronym
    ) {
        return 0.98;
    }

    if (
        second.length <= 6 &&
        second === firstAcronym
    ) {
        return 0.98;
    }

    /*
    |--------------------------------------------------------------------------
    | Token overlap
    |--------------------------------------------------------------------------
    */

    const firstWords = [...new Set(getWords(a))];
    const secondWords = [...new Set(getWords(b))];

    const commonWords = firstWords.filter(word =>
        secondWords.includes(word)
    );

    const tokenScore =
        commonWords.length /
        Math.max(firstWords.length, secondWords.length);

    /*
    |--------------------------------------------------------------------------
    | Overall spelling similarity
    |--------------------------------------------------------------------------
    */

    const maxLength = Math.max(first.length, second.length);

    const distance = levenshteinDistance(first, second);

    const spellingScore =
        maxLength === 0
            ? 0
            : 1 - distance / maxLength;

    return Math.max(tokenScore, spellingScore);
};


/*
|--------------------------------------------------------------------------
| YEAR HELPERS
|--------------------------------------------------------------------------
| Years in the DB might be stored as numbers, clean strings ("2023"),
| or messy strings ("2023-24", "23", " 2023 "). This pulls out the first
| 4-digit year it can find and compares numerically, so filtering is
| reliable no matter how the data was entered.
|--------------------------------------------------------------------------
*/

const MIN_YEAR = 2024;

const extractYear = (value) => {

    if (value === undefined || value === null) {
        return null;
    }

    const match = value.toString().match(/\d{4}/);

    if (!match) {
        return null;
    }

    return parseInt(match[0], 10);
};

const isYearAllowed = (value) => {
    const year = extractYear(value);
    return year !== null && year >= MIN_YEAR;
};


/*
|--------------------------------------------------------------------------
| FIND BEST SUBJECT
|--------------------------------------------------------------------------
*/

const findBestSubject = async (subjectName) => {

    const subjects = await Subject.find({})
    .select("name code")
    .lean();

    if (!subjects.length) {
        return null;
    }

    let bestSubject = null;
    let bestScore = 0;

    for (const subject of subjects) {

        if (!subject.name) {
            continue;
        }

        /*
        |--------------------------------------------------------------------------
        | Exact code match
        |--------------------------------------------------------------------------
        */

        if (
            subject.code &&
            normalizeText(subject.code) === normalizeText(subjectName)
        ) {
            return subject;
        }

        /*
        |--------------------------------------------------------------------------
        | Name similarity
        |--------------------------------------------------------------------------
        */

        const score = similarity(
            subjectName,
            subject.name
        );

        if (score > bestScore) {
            bestScore = score;
            bestSubject = subject;
        }
    }

    /*
    |--------------------------------------------------------------------------
    | Require a reasonable match.
    |--------------------------------------------------------------------------
    */

    if (bestScore >= 0.45) {
        console.log(
            "BEST SUBJECT:",
            bestSubject,
            "SCORE:",
            bestScore
        );

        return bestSubject;
    }

    return null;
};


/*
|--------------------------------------------------------------------------
| FIND PYQs USING SUBJECT NAME
|--------------------------------------------------------------------------
| This is the important fallback.
|
| Even if Subject collection doesn't contain the subject,
| the PYQ collection may still contain the papers.
|--------------------------------------------------------------------------
*/

const findPyqsBySubjectName = async (subjectName) => {

    const pyqs = await Pyq.find({})
        .select("title subjectCode fileUrl semester year")
        .lean();

    const matched = [];

    for (const pyq of pyqs) {

        /*
        |--------------------------------------------------------------------------
        | Only keep 2023+ papers.
        |--------------------------------------------------------------------------
        */

        if (!isYearAllowed(pyq.year)) {
            continue;
        }

        const title = pyq.title || "";
        const code = pyq.subjectCode || "";

        const titleScore = similarity(
            subjectName,
            title
        );

        const codeScore = similarity(
            subjectName,
            code
        );

        const score = Math.max(
            titleScore,
            codeScore
        );

        /*
        |--------------------------------------------------------------------------
        | Keep reasonably matching papers.
        |--------------------------------------------------------------------------
        */

        if (score >= 0.40) {
            matched.push({
                ...pyq,
                matchScore: score
            });
        }
    }

    /*
    |--------------------------------------------------------------------------
    | Highest matching papers first
    |--------------------------------------------------------------------------
    */

    matched.sort(
        (a, b) => b.matchScore - a.matchScore
    );

    return matched;
};


/*
|--------------------------------------------------------------------------
| MAIN PREDICT FUNCTION
|--------------------------------------------------------------------------
*/

const predict = async (req, res) => {

    try {

        /*
        |--------------------------------------------------------------------------
        | 1. Get subject from frontend
        |--------------------------------------------------------------------------
        */

        const { subject_name } = req.body;

        console.log(
            "SUBJECT RECEIVED:",
            subject_name
        );

        if (!subject_name || !subject_name.trim()) {

            return res.status(400).json({
                success: false,
                message: "Please enter a subject name"
            });
        }

        const cleanSubjectName =
            subject_name.trim();


        /*
        |--------------------------------------------------------------------------
        | 2. Try finding subject in Subject collection
        |--------------------------------------------------------------------------
        */

        const subject =
            await findBestSubject(
                cleanSubjectName
            );

        console.log(
            "MATCHING SUBJECT:",
            subject
        );


        /*
        |--------------------------------------------------------------------------
        | 3. Find PYQs
        |--------------------------------------------------------------------------
        */

        let pyqs = [];


        /*
        |--------------------------------------------------------------------------
        | CASE A:
        | Subject exists in the Subject collection - filter by its code.
        | Year filtering is done in JS (not in the Mongo query) because
        | "year" may not be a clean 4-digit string in every document.
        |--------------------------------------------------------------------------
        */

        if (subject && subject.code) {

            const byCode = await Pyq.find({
                subjectCode: subject.code
            })
                .select(
                    "title subjectCode fileUrl semester year"
                )
                .lean();

            pyqs = byCode.filter(pyq => isYearAllowed(pyq.year));

            console.log(
                "PYQs FOUND USING SUBJECT CODE (2023+):",
                pyqs.length
            );
        }

        /*
        |--------------------------------------------------------------------------
        | CASE B:
        | Subject collection didn't match, OR the subject code lookup
        | returned nothing. Fall back to searching directly inside PYQ
        | titles/codes.
        |--------------------------------------------------------------------------
        */

        if (!pyqs.length) {

            console.log(
                "Falling back to direct PYQ title/code search"
            );

            pyqs = await findPyqsBySubjectName(cleanSubjectName);

            console.log(
                "PYQs FOUND USING FALLBACK SEARCH (2023+):",
                pyqs.length
            );
        }


        /*
        |--------------------------------------------------------------------------
        | 4. No PYQs found
        |--------------------------------------------------------------------------
        */

        if (!pyqs.length) {

            return res.status(404).json({
                success: false,
                message:
                    `No previous year papers found for "${cleanSubjectName}" from 2023 onwards.`
            });
        }


        /*
        |--------------------------------------------------------------------------
        | 5. Remove duplicate papers
        |--------------------------------------------------------------------------
        */

        const uniquePyqs = [];

        const seen = new Set();

        for (const pyq of pyqs) {

            const key =
                pyq.fileUrl ||
                `${pyq.title}-${pyq.year}`;

            if (!seen.has(key)) {

                seen.add(key);

                uniquePyqs.push(pyq);
            }
        }


        /*
        |--------------------------------------------------------------------------
        | 6. Extract text from every PDF
        |--------------------------------------------------------------------------
        */

        let allQuestions = "";

        console.log(
            "Number of papers:",
            uniquePyqs.length
        );


        /*
        |--------------------------------------------------------------------------
        | Extract PDFs in parallel
        |--------------------------------------------------------------------------
        */

        const extractedPapers =
            await Promise.all(

                uniquePyqs.map(
                    async (pyq, index) => {

                        try {

                            console.log(
                                `Extracting paper ${index + 1}/${uniquePyqs.length}:`,
                                pyq.title
                            );

                            const text =
                                await extractPDFText(
                                    pyq.fileUrl
                                );

                            return `
----------------------------------------
QUESTION PAPER ${index + 1}
Title: ${pyq.title || "Unknown"}
Year: ${pyq.year || "Unknown"}
Subject Code: ${pyq.subjectCode || "Unknown"}
----------------------------------------

${text}
`;

                        } catch (error) {

                            console.error(
                                `Failed to extract PDF: ${pyq.title}`,
                                error.message
                            );

                            return "";
                        }
                    }
                )
            );


        allQuestions =
            extractedPapers
                .filter(Boolean)
                .join("\n\n");


        /*
        |--------------------------------------------------------------------------
        | 7. Make sure we actually extracted something
        |--------------------------------------------------------------------------
        */

        if (!allQuestions.trim()) {

            return res.status(500).json({
                success: false,
                message:
                    "Could not extract text from the available question papers."
            });
        }


        /*
        |--------------------------------------------------------------------------
        | 8. Create AI prompt
        |--------------------------------------------------------------------------
        */

//         const prompt = `
// You are an AKTU Examination Expert.

// You are analyzing previous year question papers for:

// SUBJECT:
// ${cleanSubjectName}

// Your task is to analyze ONLY the supplied previous year question papers (2023 onwards) and identify repeated patterns, important topics, and likely questions for the next examination.

// IMPORTANT RULES:

// 1. Base your analysis ONLY on the supplied question papers.
// 2. Do not invent questions unrelated to the papers.
// 3. Do not use outside knowledge.
// 4. Give higher importance to topics/questions that appear repeatedly.
// 5. Clearly distinguish repeated topics from predicted questions.
// 6. Do not mention that these predictions are guaranteed.
// 7. Do not include unnecessary introductory text.
// 8. Keep the response structured and easy for a student to read.
// 9. Use proper Markdown headings, numbered lists and bullet points.
// 10. Return ONLY the following sections.

// # Most Repeated Topics

// Identify the topics that appear repeatedly across the supplied papers.

// For each topic, briefly explain why it is important based on the papers.

// # Frequently Asked Long Questions

// List the major long-answer questions or question patterns that repeatedly appear.

// # Frequently Asked Short Questions

// List important short-answer questions or concepts that repeatedly appear.

// # Predicted Questions for Next Exam

// Based ONLY on repetition and patterns in the supplied papers, provide the most likely questions/topics for the next examination.

// Organize them clearly.

// # Confidence Score

// Give an overall confidence percentage based on how strongly the supplied papers support the prediction.

// Also briefly explain why the confidence is high, medium, or low.

// QUESTION PAPERS:

// ${allQuestions}
// `;
// const prompt = `
// You are an AKTU exam expert. Analyze ONLY the question papers below (${MIN_YEAR} onwards) for this subject: ${cleanSubjectName}.

// Rules:
// - Use only the papers given. Do not add outside questions or knowledge.
// - Ignore page numbers, headers and general exam instructions.
// - Count in how many papers each topic or question appears. More repeats = more important.
// - Write the paper year(s) next to every item.
// - No introduction and no closing text. Return only the sections below, in Markdown.
// - Keep the answer short and easy to read.

// # Most Repeated Topics
// Top 8 topics. Format: Topic - appeared in X papers (years) - one short reason.

// # Frequently Asked Long Questions
// Up to 6 long-answer questions or patterns that repeat, with years.

// # Frequently Asked Short Questions
// Up to 8 short questions or concepts that repeat, with years.

// # Predicted Questions for Next Exam
// Up to 8 likely questions or topics, based only on repetition. Next to each write "Seen in: (years)".

// # Confidence
// High, Medium or Low, with one sentence of reason based on how many papers were given and how much they repeat.

// QUESTION PAPERS:
// ${allQuestions}
// `;
const prompt = `
# TASK
You are an AKTU exam analyst. Study ONLY the question papers given below.
They are from ${MIN_YEAR} onwards, for the subject: ${cleanSubjectName}.
Find which topics and questions repeat the most. Then predict what is likely in the next exam.

# CONSTRAINTS / RULES

Source rules:
- Use only the papers given. Do not add outside questions or outside knowledge.
- Ignore page numbers, headers, roll number boxes and general exam instructions.
- If text looks broken or unclear, skip it. Do not guess.

Counting rules:
- First, count how many different papers are given. Note their years.
- Count each topic once per paper, even if it appears many times in that paper.
- Treat the same question worded differently as ONE item. Group them together.
- A topic is also the same if only the example or numbers change.
- Rank by number of papers first. If tied, rank the more recent year higher.
- Write the paper year(s) next to every item. Never invent a year.
- Never say a topic appeared in more papers than were given.

Prediction rules:
- Base predictions only on repetition and on patterns in the given papers.
- Rank higher: topics that repeat often AND appeared in the latest papers.
- Rank higher: topics that repeated often in the past but are missing from the latest paper (they may be due).
- Do not predict any topic that never appeared in the given papers.
- Keep long and short question types separate. Long questions stay long, short stay short.

Style rules:
- No introduction and no closing text.
- Use simple, short sentences and easy words.
- Return only the sections below, in Markdown, in this exact order.
- If a section has fewer items than the limit, show only the real ones. Do not pad.

# OUTPUT

## Papers Analyzed
Total papers: N. Years: (list).

## Most Repeated Topics
Top 8. One line each:
Topic - in X of N papers (years) - one short reason.

## Frequently Asked Long Questions
Up to 6. One line each:
Question or pattern - in X of N papers (years) - marks if shown in the paper.

## Frequently Asked Short Questions
Up to 8. One line each:
Question or concept - in X of N papers (years).

## Predicted Questions for Next Exam
Up to 8, best first. One line each:
Question or topic - Seen in: (years) - Long or Short - Why: repeated / due.

## Confidence
High, Medium or Low. One sentence of reason. Base it on how many papers were given and how much they repeat.
(High = 5 or more papers with clear repeats. Medium = 3-4 papers or some repeats. Low = 1-2 papers or few repeats.)

QUESTION PAPERS:
${allQuestions}
`;

        /*
        |--------------------------------------------------------------------------
        | 9. Log prompt information
        |--------------------------------------------------------------------------
        */

        console.log(
            "Prompt length:",
            prompt.length
        );

        console.log(
            "Number of papers sent to AI:",
            uniquePyqs.length
        );


        /*
        |--------------------------------------------------------------------------
        | 10. Generate prediction
        |--------------------------------------------------------------------------
        */

        const prediction =
            await generateContent(prompt);


        console.log(
            "After generateContent"
        );

        console.log(
            "Prediction type:",
            typeof prediction
        );


        /*
        |--------------------------------------------------------------------------
        | 11. Return prediction
        |--------------------------------------------------------------------------
        */

        return res.json({
            success: true,
            subject: cleanSubjectName,
            papersAnalyzed: uniquePyqs.length,
            prediction
        });


        } catch (err) {

        console.error(
            "AI PREDICT ERROR:",
            err
        );

        // Gemini is busy
        const isBusy =
            err.status === 503 ||
            err.status === 429 ||
            err.message?.includes("UNAVAILABLE");

        if (isBusy) {
            return res.status(503).json({
                success: false,
                message: "The AI is busy right now. Please try again in a minute."
            });
        }

        // any other error
        return res.status(500).json({
            success: false,
            message: "Failed to generate prediction. Please try again."
        });
    }
};


module.exports = {
    predict
};