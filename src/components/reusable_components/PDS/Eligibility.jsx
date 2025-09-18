import React from 'react'

const Eligibility = ({ setIsCurrentTab }) => {
  function setIsCurrentTabHandlerNext() {
    setIsCurrentTab(6);
  }
  function setIsCurrentTabHandlerBack() {
    setIsCurrentTab(4);
  }
  return (
    <div className="min-h-[400px] w-full flex flex-col justify-start items-start gap-4">
      <div className="relative flex flex-col w-full h-full overflow-auto text-gray-700 bg-white shadow-md rounded-xs bg-clip-border">
        <div className="p-4 w-full text-start">
          <p className="ml-2 text-sm">
            Note: Applicants with eligibility on the basis of Presidential
            Decree 907 (Granting Civil Service Eligibility to College Honor
            Graduates), please input "N/A" on the "Rating" field.
          </p>
        </div>
        <table className="w-full table-auto">
          <thead>
            <tr>
              <th className="p-4 border border-gray-300 bg-gray-100">
                <p className="block text-sm antialiased font-semibold text-gray-900 leading-none text-center">
                  RA 1080 (Board Bar) Under Special/CES/CSEE/Baranggay
                  Eligibity/Driver's License
                </p>
              </th>
              <th className="p-4 border border-gray-300 bg-gray-100">
                <p className="block text-sm antialiased font-semibold text-gray-900 leading-none text-center">
                  Rating (if applicable)
                </p>
              </th>
              <th className="p-4 border border-gray-300 bg-gray-100">
                <p className="block text-sm antialiased font-semibold text-gray-900 leading-none text-center">
                  Date of Examination/Conferment
                </p>
              </th>
              <th className="p-4 border border-gray-300 bg-gray-100">
                <p className="block text-sm antialiased font-semibold text-gray-900 leading-none text-center">
                  Place of Examination/Conferment
                </p>
              </th>
              <th className="p-4 border border-gray-300 bg-gray-100">
                <p className="block text-sm antialiased font-semibold text-gray-900 leading-none text-center">
                  License Number (if applicable)
                </p>
              </th>
              <th className="p-4 border border-gray-300 bg-gray-100">
                <p className="block text-sm antialiased font-semibold text-gray-900 leading-none text-center">
                  Date of Validity
                </p>
              </th>
              <th className="p-4 border border-gray-300 bg-gray-100">
                <p className="block text-sm antialiased font-semibold text-gray-900 leading-none text-center">
                  Remove
                </p>
              </th>
            </tr>
          </thead>
          <tbody></tbody>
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

export default Eligibility