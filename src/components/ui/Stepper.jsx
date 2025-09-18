import React from 'react'

const Stepper = ({ isCurrentTab }) => {
  return (
    <div className="container mx-auto overflow-x-auto ">
      <ul className="flex w-[80%] list-none">
        {/* Normal State */}
        <li
          data-content=""
          className={`flex-1 h-[60px] mr-[5px] relative  before:content-[''] before:block before:w-0 before:h-0 before:border-t-[30px] before:border-t-transparent before:border-b-[30px] before:border-b-transparent before:border-l-[30px] before:border-l-white before:absolute before:top-1/2 before:-translate-y-1/2 before:left-0 after:content-[''] after:block after:w-0 after:h-0 after:border-t-[30px] after:border-t-transparent after:border-b-[30px] after:border-b-transparent after:border-l-[30px] after:absolute after:top-1/2 after:-translate-y-1/2 after:right-[-30px] after:z-[1] ${
            isCurrentTab === 1
              ? "bg-[#466fc2] text-white after:border-l-[#466fc2]"
              : "bg-gray-300 text-gray-900 after:border-l-gray-300"
          }`}
        >
          <div className="content flex items-center px-[6px] py-[5px] w-full z-[2] justify-center mt-2">
            <span className="status-name text-[12px] leading-[15px] break-words">
              Personal <br /> Information
            </span>
          </div>
        </li>
        {/* Active Tab */}
        <li
          data-content=""
          className={`flex-1 h-[60px] mr-[5px] relative  before:content-[''] before:block before:w-0 before:h-0 before:border-t-[30px] before:border-t-transparent before:border-b-[30px] before:border-b-transparent before:border-l-[30px] before:border-l-white before:absolute before:top-1/2 before:-translate-y-1/2 before:left-0 after:content-[''] after:block after:w-0 after:h-0 after:border-t-[30px] after:border-t-transparent after:border-b-[30px] after:border-b-transparent after:border-l-[30px] after:absolute after:top-1/2 after:-translate-y-1/2 after:right-[-30px] after:z-[1] ${
            isCurrentTab === 2
              ? "bg-[#466fc2] text-white after:border-l-[#466fc2]"
              : "bg-gray-300 text-gray-900 after:border-l-gray-300"
          }`}
        >
          <div className="content flex items-center px-[6px] py-[5px] w-full z-[2] justify-center mt-2">
            <span className="status-name text-[12px] leading-[15px] break-words">
              Educational <br /> Background
            </span>
          </div>
        </li>
        {/* Normal State */}
        <li
          data-content=""
          className={`flex-1 h-[60px] mr-[5px] relative before:content-[''] before:block before:w-0 before:h-0 before:border-t-[30px] before:border-t-transparent before:border-b-[30px] before:border-b-transparent before:border-l-[30px] before:border-l-white before:absolute before:top-1/2 before:-translate-y-1/2 before:left-0 after:content-[''] after:block after:w-0 after:h-0 after:border-t-[30px] after:border-t-transparent after:border-b-[30px] after:border-b-transparent after:border-l-[30px] after:absolute after:top-1/2 after:-translate-y-1/2 after:right-[-30px] after:z-[1] ${
            isCurrentTab === 3
              ? "bg-[#466fc2] text-white after:border-l-[#466fc2]"
              : "bg-gray-300 text-gray-900 after:border-l-gray-300"
          }`}
        >
          <div className="content flex items-center px-[6px] py-[5px] w-full z-[2] justify-center mt-2">
            <span className="status-name text-[12px] leading-[15px] break-words">
              Work History
            </span>
          </div>
        </li>
        {/* Normal State */}
        <li
          data-content=""
          className={`flex-1 h-[60px] mr-[5px] relative before:content-[''] before:block before:w-0 before:h-0 before:border-t-[30px] before:border-t-transparent before:border-b-[30px] before:border-b-transparent before:border-l-[30px] before:border-l-white before:absolute before:top-1/2 before:-translate-y-1/2 before:left-0 after:content-[''] after:block after:w-0 after:h-0 after:border-t-[30px] after:border-t-transparent after:border-b-[30px] after:border-b-transparent after:border-l-[30px] after:absolute after:top-1/2 after:-translate-y-1/2 after:right-[-30px] after:z-[1] ${
            isCurrentTab === 4
              ? "bg-[#466fc2] text-white after:border-l-[#466fc2]"
              : "bg-gray-300 text-gray-900 after:border-l-gray-300"
          }`}
        >
          <div className="content flex items-center px-[6px] py-[5px] w-full z-[2] justify-center mt-2">
            <span className="status-name text-[12px] leading-[15px] break-words">
              Learning and <br /> Development
            </span>
          </div>
        </li>
        {/* Normal State */}
        <li
          data-content=""
          className={`flex-1 h-[60px] mr-[5px] relative before:content-[''] before:block before:w-0 before:h-0 before:border-t-[30px] before:border-t-transparent before:border-b-[30px] before:border-b-transparent before:border-l-[30px] before:border-l-white before:absolute before:top-1/2 before:-translate-y-1/2 before:left-0 after:content-[''] after:block after:w-0 after:h-0 after:border-t-[30px] after:border-t-transparent after:border-b-[30px] after:border-b-transparent after:border-l-[30px] after:absolute after:top-1/2 after:-translate-y-1/2 after:right-[-30px] after:z-[1] ${
            isCurrentTab === 5
              ? "bg-[#466fc2] text-white after:border-l-[#466fc2]"
              : "bg-gray-300 text-gray-900 after:border-l-gray-300"
          }`}
        >
          <div className="content flex items-center px-[6px] py-[5px] w-full z-[2] justify-center mt-2">
            <span className="status-name text-[12px] leading-[15px] break-words">
              Eligibility
            </span>
          </div>
        </li>
        {/* Normal State */}
        <li
          data-content=""
          className={`flex-1 h-[60px] mr-[5px] relative before:content-[''] before:block before:w-0 before:h-0 before:border-t-[30px] before:border-t-transparent before:border-b-[30px] before:border-b-transparent before:border-l-[30px] before:border-l-white before:absolute before:top-1/2 before:-translate-y-1/2 before:left-0 after:content-[''] after:block after:w-0 after:h-0 after:border-t-[30px] after:border-t-transparent after:border-b-[30px] after:border-b-transparent after:border-l-[30px] after:absolute after:top-1/2 after:-translate-y-1/2 after:right-[-30px] after:z-[1] ${
            isCurrentTab === 6
              ? "bg-[#466fc2] text-white after:border-l-[#466fc2]"
              : "bg-gray-300 text-gray-900 after:border-l-gray-300"
          }`}
        >
          <div className="content flex items-center px-[6px] py-[5px] w-full z-[2] justify-center mt-2">
            <span className="status-name text-[12px] leading-[15px] break-words">
              Family Data
            </span>
          </div>
        </li>
        {/* Normal State */}
        <li
          data-content=""
          className={`flex-1 h-[60px] mr-[5px] relative before:content-[''] before:block before:w-0 before:h-0 before:border-t-[30px] before:border-t-transparent before:border-b-[30px] before:border-b-transparent before:border-l-[30px] before:border-l-white before:absolute before:top-1/2 before:-translate-y-1/2 before:left-0 after:content-[''] after:block after:w-0 after:h-0 after:border-t-[30px] after:border-t-transparent after:border-b-[30px] after:border-b-transparent after:border-l-[30px] after:absolute after:top-1/2 after:-translate-y-1/2 after:right-[-30px] after:z-[1] ${
            isCurrentTab === 7 || isCurrentTab === 8
              ? "bg-[#466fc2] text-white after:border-l-[#466fc2]"
              : "bg-gray-300 text-gray-900 after:border-l-gray-300"
          }`}
        >
          <div className="content flex items-center px-[6px] py-[5px] w-full z-[2] justify-center mt-2">
            <span className="status-name text-[12px] leading-[15px] break-words">
              Others
            </span>
          </div>
        </li>
      </ul>
    </div>
  );
}

export default Stepper