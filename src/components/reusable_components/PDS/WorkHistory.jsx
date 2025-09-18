import React from 'react'

const WorkHistory = ({ setIsCurrentTab }) => {
  function setIsCurrentTabHandlerNext() {
    setIsCurrentTab(4);
  }
  function setIsCurrentTabHandlerBack() {
    setIsCurrentTab(2);
  }
  return (
    <div className="min-h-[400px] w-full flex flex-col justify-start items-start gap-4">
      <div className="relative flex flex-col w-full h-full overflow-auto text-gray-700 bg-white shadow-md rounded-xs bg-clip-border">
        <table className="w-full table-auto">
          <thead>
            <tr>
              <th className="p-4 border border-gray-300 bg-gray-100">
                <p className="block text-sm antialiased font-semibold text-gray-900 leading-none text-center">
                  From
                </p>
              </th>
              <th className="p-4 border border-gray-300 bg-gray-100">
                <p className="block text-sm antialiased font-semibold text-gray-900 leading-none text-center">
                  To
                </p>
              </th>
              <th className="p-4 border border-gray-300 bg-gray-100">
                <p className="block text-sm antialiased font-semibold text-gray-900 leading-none text-center">
                  Present
                </p>
              </th>
              <th className="p-4 border border-gray-300 bg-gray-100">
                <p className="block text-sm antialiased font-semibold text-gray-900 leading-none text-center">
                  *Position Title
                </p>
              </th>
              <th className="p-4 border border-gray-300 bg-gray-100">
                <p className="block text-sm antialiased font-semibold text-gray-900 leading-none text-center">
                  *Department / Agency / Office / Company
                </p>
              </th>
              <th className="p-4 border border-gray-300 bg-gray-100">
                <p className="block text-sm antialiased font-semibold text-gray-900 leading-none text-center">
                  *Monthly Salary
                </p>
              </th>
              <th className="p-4 border border-gray-300 bg-gray-100">
                <p className="block text-sm antialiased font-semibold text-gray-900 leading-none text-center">
                  Salary Grade
                </p>
              </th>
              <th className="p-4 border border-gray-300 bg-gray-100">
                <p className="block text-sm antialiased font-semibold text-gray-900 leading-none text-center">
                  Status of Appointment
                </p>
              </th>
              <th className="p-4 border border-gray-300 bg-gray-100">
                <p className="block text-sm antialiased font-semibold text-gray-900 leading-none text-center">
                  Government Service
                </p>
              </th>
              <th className="p-4 border border-gray-300 bg-gray-100">
                <p className="block text-sm antialiased font-semibold text-gray-900 leading-none text-center">
                  Separation Date
                </p>
              </th>
              <th className="p-4 border border-gray-300 bg-gray-100">
                <p className="block text-sm antialiased font-semibold text-gray-900 leading-none text-center">
                  *Separation Remarks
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

export default WorkHistory