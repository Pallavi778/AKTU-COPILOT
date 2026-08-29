const axios = require("axios");
const pdf = require("pdf-parse");

const extractPDFText = async (fileUrl) => {
    try {
        console.log(fileUrl);

        const response = await axios.get(fileUrl, {
            responseType: "arraybuffer",
        });

        const data = await pdf(response.data);

        return data.text;

    } catch (error) {
        console.error("Error extracting PDF:", error);
        throw error;
    }
};

module.exports = { extractPDFText };

// In this file, extractPDFText(fileUrl) is the main function that takes the PDF URL, downloads the PDF using axios.get(),
//  and then extracts its text using pdf(response.data). axios.get() is responsible for downloading the PDF,
//  while pdf() from pdf-parse reads the downloaded PDF and gives us the extracted text through data.text it get return to extractPdfText function. Finally,
//  module.exports makes extractPDFText() available to other backend files.