import React from "react";
import { FolderOpen, ExternalLink } from "lucide-react";
function NotesRepository() {
return ( <div className="w-full min-h-[80vh] flex items-center justify-center px-4">
        <div className="
            flex flex-col items-center justify-center
            gap-5
            p-10 sm:p-12
            rounded-2xl
            bg-white/[0.16]
            backdrop-blur-xl
            border border-white/30
            shadow-xl
            transition-all duration-300
            hover:shadow-2xl
            hover:bg-white/[0.20]
            max-w-md w-full
        ">

            {/* Notes Repository Icon */}
            <div className="
                w-20 h-20
                flex items-center justify-center
                rounded-2xl
                bg-orange-500/20
                border border-orange-400/30
            ">
                <FolderOpen className="w-11 h-11 text-yellow-400" />
            </div>

            {/* Heading */}
            <h2 className="text-2xl font-bold text-white">
                Notes Repository
            </h2>

            {/* Description */}
            <p className="text-sm text-white/70 text-center leading-relaxed">
                Access your study materials and academic notes
                in one place. Explore the available resources
                and prepare smarter.
            </p>

            {/* Google Drive Link */}
            <a
                href="https://drive.google.com/drive/folders/1iebOEYcCJKexGpo8TbRs6BxqUZ8zDjMr?usp=drive_link"
                target="_blank"
                rel="noopener noreferrer"
                className="
                    flex items-center justify-center gap-2
                    px-7 py-3
                    rounded-xl
                    bg-yellow-500
                    hover:bg-orange-600
                    text-white font-semibold
                    shadow-lg shadow-orange-500/20
                    transition-all duration-300
                    hover:scale-105
                    cursor-pointer
                "
            >
                Access Notes
                <ExternalLink className="w-4 h-4" />
            </a>

        </div>

    </div>
);

}

export default NotesRepository;
