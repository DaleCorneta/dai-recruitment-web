const VacancyPosition = () => {
  return (
    <>
      <div className="p-4">
        <h3 className="text-xl font-bold">Vacancy Position Plantilla</h3>
      </div>
      <hr className="h-[1px] bg-gray-200 border-0" />
      <div className="px-4 flex flex-col items-start justify-start w-full h-full py-4 overflow-x-auto">
        <table className="table-auto w-full h-[75%]">
          <tbody>
            <tr className="m-2">
              <td className="text-end p-2">
                <label
                  htmlFor="plantilla-item"
                  className="text-gray-700 font-medium"
                >
                  Plantilla Item
                </label>
              </td>
              <td className="text-start p-2">
                <input
                  type="text"
                  id="plantilla-item"
                  name="plantilla-item"
                  className="border border-gray-300 rounded-md px-3 py-2 bg-gray-100"
                  value="NCIPB-INTER2-34-2008"
                  readOnly
                />
              </td>
            </tr>
            <tr className="m-2">
              <td className="text-end p-2">
                <label
                  htmlFor="position-title"
                  className="text-gray-700 font-medium"
                >
                  Position Title
                </label>
              </td>
              <td className="text-start p-2">
                <input
                  type="text"
                  id="position-title"
                  name="position-title"
                  className="border border-gray-300 rounded-md px-3 py-2 bg-gray-100"
                  value="Interpreter II"
                  readOnly
                />
              </td>
            </tr>
            <tr className="m-2">
              <td className="text-end p-2">
                <label
                  htmlFor="salary-grade"
                  className="text-gray-700 font-medium"
                >
                  Salary Grade
                </label>
              </td>
              <td className="text-start p-2">
                <input
                  type="text"
                  id="salary-grade"
                  name="salary-grade"
                  className="border border-gray-300 rounded-md px-3 py-2 bg-gray-100"
                  value="10"
                  readOnly
                />
              </td>
            </tr>
            <tr className="m-2">
              <td className="text-end p-2">
                <label
                  htmlFor="basic-salary"
                  className="text-gray-700 font-medium"
                >
                  Basic Salary
                </label>
              </td>
              <td className="text-start p-2">
                <input
                  type="text"
                  id="basic-salary"
                  name="basic-salary"
                  className="border border-gray-300 rounded-md px-3 py-2 bg-gray-100"
                  value="Php 23,176.00"
                  readOnly
                />
              </td>
            </tr>
            <tr className="m-2">
              <td className="text-end p-2">
                <label
                  htmlFor="place-of-assignment"
                  className="text-gray-700 font-medium"
                >
                  Place of Assignment
                </label>
              </td>
              <td className="text-start p-2">
                <input
                  type="text"
                  id="place-of-assignment"
                  name="place-of-assignment"
                  className="border border-gray-300 rounded-md px-3 py-2 bg-gray-100"
                  value="Public Assistance Division - Legal Affairs  - CO"
                  readOnly
                />
              </td>
            </tr>
            <tr className="m-2">
              <td className="text-end p-2">
                <label
                  htmlFor="vacancy-status"
                  className="text-gray-700 font-medium"
                >
                  Vacancy Status
                </label>
              </td>
              <td className="text-start p-2">
                <input
                  type="text"
                  id="vacancy-status"
                  name="vacancy-status"
                  className="border border-gray-300 rounded-md px-3 py-2 bg-gray-100"
                  value="Active"
                  readOnly
                />
              </td>
            </tr>
          </tbody>
        </table>
        <div className="flex items-center justify-center w-full mt-2">
          <button className="border border-gray-300 px-4 py-1 rounded-md bg-amber-200 hover:bg-amber-300">
            Download Job Description Form
          </button>
        </div>
      </div>
    </>
  );
}

export default VacancyPosition