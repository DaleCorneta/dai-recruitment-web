import React from "react";

const EducationalBackground = ({ setIsCurrentTab }) => {
  function setIsCurrentTabHandlerNext() {
    setIsCurrentTab(3);
  }
  function setIsCurrentTabHandlerBack() {
    setIsCurrentTab(1);
  }
  return (
    <div className="min-h-[400px] w-full flex flex-col justify-start items-start gap-4">
      <div className="relative flex flex-col w-full h-full overflow-auto text-gray-700 bg-white shadow-md rounded-xs bg-clip-border">
        <table className="w-full table-auto">
          <thead>
            <tr>
              <th className="p-4 border border-gray-300 bg-gray-100">
                <p className="block text-sm antialiased font-semibold text-gray-900 leading-none text-center">
                  LEVEL
                </p>
              </th>
              <th className="p-4 border border-gray-300 bg-gray-100">
                <p className="block text-sm antialiased font-semibold text-gray-900 leading-none text-center">
                  NAME OF SCHOOL (Write in full/ Do not abbreviate)
                </p>
              </th>
              <th className="p-4 border border-gray-300 bg-gray-100">
                <p className="block text-sm antialiased font-semibold text-gray-900 leading-none text-center">
                  FROM
                </p>
              </th>
              <th className="p-4 border border-gray-300 bg-gray-100">
                <p className="block text-sm antialiased font-semibold text-gray-900 leading-none text-center">
                  TO
                </p>
              </th>
              <th className="p-4 border border-gray-300 bg-gray-100">
                <p className="block text-sm antialiased font-semibold text-gray-900 leading-none text-center">
                  YEAR GRADUATED
                </p>
              </th>
              <th className="p-4 border border-gray-300 bg-gray-100">
                <p className="block text-sm antialiased font-semibold text-gray-900 leading-none text-center">
                  HIGHEST LEVEL/UNITS EARNED/DEGREE
                </p>
              </th>
              <th className="p-4 border border-gray-300 bg-gray-100">
                <p className="block text-sm antialiased font-semibold text-gray-900 leading-none text-center">
                  SCHOLARSHIP/ACADEMIC HONORS RECEIVED
                </p>
              </th>
              <th className="p-4 border border-gray-300 bg-gray-100">
                <p className="block text-sm antialiased font-semibold text-gray-900 leading-none text-center">
                  ADDITIONAL SCHOOL/COURSES
                </p>
              </th>
              <th className="p-4 border border-gray-300 bg-gray-100">
                <p className="block text-sm antialiased font-semibold text-gray-900 leading-none text-center"></p>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="p-4 border border-gray-300">
                <p className="block text-sm antialiased font-normal leading-normal text-blue-gray-900">
                  *Elementary
                </p>
              </td>
              <td className="p-4 border border-gray-300">
                <p className="block text-sm antialiased font-normal leading-normal text-blue-gray-900"></p>
              </td>
              <td className="p-4 border border-gray-300">
                <p className="block text-sm antialiased font-normal leading-normal text-blue-gray-900"></p>
              </td>
              <td className="p-4 border border-gray-300">
                <p className="block text-sm antialiased font-normal leading-normal text-blue-gray-900"></p>
              </td>
              <td className="p-4 border border-gray-300">
                <p className="block text-sm antialiased font-normal leading-normal text-blue-gray-900"></p>
              </td>
              <td className="p-4 border border-gray-300">
                <p className="block text-sm antialiased font-normal leading-normal text-blue-gray-900"></p>
              </td>
              <td className="p-4 border border-gray-300">
                <p className="block text-sm antialiased font-normal leading-normal text-blue-gray-900"></p>
              </td>
              <td className="p-4 border border-gray-300">
                <p className="block text-sm antialiased font-normal leading-normal text-blue-gray-900"></p>
              </td>
              <td className="p-4 border border-gray-300">
                <button className="border border-gray-300 px-4 py-1 rounded-md bg-blue-600 hover:bg-blue-500 text-white text-sm">
                  Add
                </button>
              </td>
            </tr>
            <tr>
              <td className="p-4 border border-gray-300">
                <p className="block text-sm antialiased font-normal leading-normal text-blue-gray-900">
                  *Secondary
                </p>
              </td>
              <td className="p-4 border border-gray-300">
                <p className="block text-sm antialiased font-normal leading-normal text-blue-gray-900"></p>
              </td>
              <td className="p-4 border border-gray-300">
                <p className="block text-sm antialiased font-normal leading-normal text-blue-gray-900"></p>
              </td>
              <td className="p-4 border border-gray-300">
                <p className="block text-sm antialiased font-normal leading-normal text-blue-gray-900"></p>
              </td>
              <td className="p-4 border border-gray-300">
                <p className="block text-sm antialiased font-normal leading-normal text-blue-gray-900"></p>
              </td>
              <td className="p-4 border border-gray-300">
                <p className="block text-sm antialiased font-normal leading-normal text-blue-gray-900"></p>
              </td>
              <td className="p-4 border border-gray-300">
                <p className="block text-sm antialiased font-normal leading-normal text-blue-gray-900"></p>
              </td>
              <td className="p-4 border border-gray-300">
                <p className="block text-sm antialiased font-normal leading-normal text-blue-gray-900"></p>
              </td>
              <td className="p-4 border border-gray-300">
                <button className="border border-gray-300 px-4 py-1 rounded-md bg-blue-600 hover:bg-blue-500 text-white text-sm">
                  Add
                </button>
              </td>
            </tr>
            <tr>
              <td className="p-4 border border-gray-300">
                <p className="block text-sm antialiased font-normal leading-normal text-blue-gray-900">
                  Vocational / Trade Course
                </p>
              </td>
              <td className="p-4 border border-gray-300">
                <p className="block text-sm antialiased font-normal leading-normal text-blue-gray-900"></p>
              </td>
              <td className="p-4 border border-gray-300">
                <p className="block text-sm antialiased font-normal leading-normal text-blue-gray-900"></p>
              </td>
              <td className="p-4 border border-gray-300">
                <p className="block text-sm antialiased font-normal leading-normal text-blue-gray-900"></p>
              </td>
              <td className="p-4 border border-gray-300">
                <p className="block text-sm antialiased font-normal leading-normal text-blue-gray-900"></p>
              </td>
              <td className="p-4 border border-gray-300">
                <p className="block text-sm antialiased font-normal leading-normal text-blue-gray-900"></p>
              </td>
              <td className="p-4 border border-gray-300">
                <p className="block text-sm antialiased font-normal leading-normal text-blue-gray-900"></p>
              </td>
              <td className="p-4 border border-gray-300">
                <p className="block text-sm antialiased font-normal leading-normal text-blue-gray-900"></p>
              </td>
              <td className="p-4 border border-gray-300">
                <button className="border border-gray-300 px-4 py-1 rounded-md bg-blue-600 hover:bg-blue-500 text-white text-sm">
                  Add
                </button>
              </td>
            </tr>
            <tr>
              <td className="p-4 border border-gray-300">
                <p className="block text-sm antialiased font-normal leading-normal text-blue-gray-900">
                  College
                </p>
              </td>
              <td className="p-4 border border-gray-300">
                <p className="block text-sm antialiased font-normal leading-normal text-blue-gray-900"></p>
              </td>
              <td className="p-4 border border-gray-300">
                <p className="block text-sm antialiased font-normal leading-normal text-blue-gray-900"></p>
              </td>
              <td className="p-4 border border-gray-300">
                <p className="block text-sm antialiased font-normal leading-normal text-blue-gray-900"></p>
              </td>
              <td className="p-4 border border-gray-300">
                <p className="block text-sm antialiased font-normal leading-normal text-blue-gray-900"></p>
              </td>
              <td className="p-4 border border-gray-300">
                <p className="block text-sm antialiased font-normal leading-normal text-blue-gray-900"></p>
              </td>
              <td className="p-4 border border-gray-300">
                <p className="block text-sm antialiased font-normal leading-normal text-blue-gray-900"></p>
              </td>
              <td className="p-4 border border-gray-300">
                <p className="block text-sm antialiased font-normal leading-normal text-blue-gray-900"></p>
              </td>
              <td className="p-4 border border-gray-300">
                <button className="border border-gray-300 px-4 py-1 rounded-md bg-blue-600 hover:bg-blue-500 text-white text-sm">
                  Add
                </button>
              </td>
            </tr>
            <tr>
              <td className="p-4 border border-gray-300">
                <p className="block text-sm antialiased font-normal leading-normal text-blue-gray-900">
                  Graduate Studies
                </p>
              </td>
              <td className="p-4 border border-gray-300">
                <p className="block text-sm antialiased font-normal leading-normal text-blue-gray-900"></p>
              </td>
              <td className="p-4 border border-gray-300">
                <p className="block text-sm antialiased font-normal leading-normal text-blue-gray-900"></p>
              </td>
              <td className="p-4 border border-gray-300">
                <p className="block text-sm antialiased font-normal leading-normal text-blue-gray-900"></p>
              </td>
              <td className="p-4 border border-gray-300">
                <p className="block text-sm antialiased font-normal leading-normal text-blue-gray-900"></p>
              </td>
              <td className="p-4 border border-gray-300">
                <p className="block text-sm antialiased font-normal leading-normal text-blue-gray-900"></p>
              </td>
              <td className="p-4 border border-gray-300">
                <p className="block text-sm antialiased font-normal leading-normal text-blue-gray-900"></p>
              </td>
              <td className="p-4 border border-gray-300">
                <p className="block text-sm antialiased font-normal leading-normal text-blue-gray-900"></p>
              </td>
              <td className="p-4 border border-gray-300">
                <button className="border border-gray-300 px-4 py-1 rounded-md bg-blue-600 hover:bg-blue-500 text-white text-sm">
                  Add
                </button>
              </td>
            </tr>
          </tbody>
        </table>
        <div className="p-4 flex flex-row w-full items-center justify-center">
          <button className="border border-gray-300 px-4 py-1 rounded-md bg-green-400 hover:bg-green-500 text-white text-sm">
            Add New Record
          </button>
        </div>
      </div>
      <div className="flex flex-col xl:flex-row justify-center xl:justify-between items-center w-full gap-4">
        <button
          onClick={setIsCurrentTabHandlerBack}
          className="border border-gray-300 px-4 py-1 rounded-md bg-red-400 hover:bg-red-500 w-[180px]"
        >
          Back
        </button>
        <button
          onClick={setIsCurrentTabHandlerNext}
          className="border border-gray-300 px-4 py-1 rounded-md bg-green-400 hover:bg-green-500 w-[180px]"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default EducationalBackground;
