import React from "react";

interface AboutLessonProps {
  about: string;
  contents?: string[];
}

const AboutLesson: React.FC<AboutLessonProps> = ({ about, contents }) => {
  const topics = Array.isArray(contents) ? contents.filter(Boolean) : [];
  return (
    <div className='space-y-5'>
      <p className='text-[15px] leading-relaxed text-[#424245] whitespace-pre-line'>
        {about}
      </p>
      {topics.length > 0 && (
        <div className='rounded-2xl bg-[#F5F5F7] p-5'>
          <h3 className='text-[13px] font-semibold text-[#1D1D1F] mb-3'>
            Key topics covered in this lesson
          </h3>
          <ul className='space-y-2'>
            {topics.map((item, idx) => (
              <li
                key={idx}
                className='flex items-start gap-2.5 text-[14px] text-[#424245]'
              >
                <span className='mt-2 h-1.5 w-1.5 rounded-full bg-[#0071E3] shrink-0' />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default AboutLesson;
