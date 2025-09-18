const VacancyPublication = () => {
  return (
    <>
      <div className="p-4">
        <h3 className="text-xl font-bold">Vacancy Publication</h3>
      </div>
      <hr className="h-[1px] bg-gray-200 border-0" />
      <div className="px-4 flex flex-col items-start justify-start w-full h-full py-4 overflow-x-auto">
        <table className="table-auto w-full h-[25%]">
          <tbody>
            <tr className="m-2">
              <td className="text-end p-2">
                <label
                  htmlFor="date-of-publication"
                  className="text-gray-700 font-medium"
                >
                  Date of Publication
                </label>
              </td>
              <td className="text-start p-2">
                <input
                  type="text"
                  id="date-of-publication"
                  name="date-of-publication"
                  className="border border-gray-300 rounded-md px-3 py-2 bg-gray-100"
                  value="06/13/2024"
                  readOnly
                />
              </td>
            </tr>
            <tr className="m-2">
              <td className="text-end p-2">
                <label htmlFor="deadline" className="text-gray-700 font-medium">
                  Deadline of Submission
                </label>
              </td>
              <td className="text-start p-2">
                <input
                  type="text"
                  id="deadline"
                  name="deadline"
                  className="border border-gray-300 rounded-md px-3 py-2 bg-gray-100"
                  value="06/13/2024"
                  readOnly
                />
              </td>
            </tr>
          </tbody>
        </table>
        <div className="flex items-center justify-center w-full mt-2">
          <button className="border border-gray-300 px-4 py-1 rounded-md bg-amber-200 hover:bg-amber-300">
            Download Announcement for Publication
          </button>
        </div>
      </div>
    </>
  );
};

export default VacancyPublication;
