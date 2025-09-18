import React from 'react'

const FamilyData = ({ setIsCurrentTab }) => {
  function setIsCurrentTabHandlerNext() {
    setIsCurrentTab(7);
  }
  function setIsCurrentTabHandlerBack() {
    setIsCurrentTab(5);
  }
  return (
    <div className="min-h-[400px] w-full flex flex-col justify-start items-start gap-4">
      <div className="relative flex flex-col w-full h-full overflow-auto text-gray-700 bg-white shadow-md rounded-xs bg-clip-border">
        <div className="p-4 w-full text-start">
          <p className="ml-2 text-sm">
            (Parents, Spouse, Children, Brothers and Sisters) Please put "+" in
            the "Age" columnif family member is deceased. In case of female
            spouse and mother of applicant, use her complete maiden name
          </p>
        </div>
        <table className="w-full table-auto">
          <thead>
            <tr>
              <th className="p-4 border border-gray-300 bg-gray-100">
                <p className="block text-sm antialiased font-semibold text-gray-900 leading-none text-center">
                  *Full Name
                </p>
              </th>
              <th className="p-4 border border-gray-300 bg-gray-100">
                <p className="block text-sm antialiased font-semibold text-gray-900 leading-none text-center">
                  *Birth Date
                </p>
              </th>
              <th className="p-4 border border-gray-300 bg-gray-100">
                <p className="block text-sm antialiased font-semibold text-gray-900 leading-none text-center">
                  *Age
                </p>
              </th>
              <th className="p-4 border border-gray-300 bg-gray-100">
                <p className="block text-sm antialiased font-semibold text-gray-900 leading-none text-center">
                  *Relation
                </p>
              </th>
              <th className="p-4 border border-gray-300 bg-gray-100">
                <p className="block text-sm antialiased font-semibold text-gray-900 leading-none text-center">
                  Profession / Occupation
                </p>
              </th>
              <th className="p-4 border border-gray-300 bg-gray-100">
                <p className="block text-sm antialiased font-semibold text-gray-900 leading-none text-center">
                  Employer Note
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

export default FamilyData