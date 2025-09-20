"use client";
import { truncateWords } from "@/lib/text-utils";

interface TruncatedTextProps {
  text: string;
  wordLimit?: number;
  className?: string;
  title?: string;
}

export default function TruncatedText({ 
  text, 
  wordLimit = 5, 
  className = "", 
  title 
}: TruncatedTextProps) {
  const truncatedText = truncateWords(text, wordLimit);
  const fullText = title || text;

  return (
    <span className={className} title={fullText}>
      {truncatedText}
    </span>
  );
}
