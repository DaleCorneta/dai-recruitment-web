const QualificationStandard = () => {
  return (
    <>
      <div className="p-4">
        <h3 className="text-xl font-bold">CSC Qualification Standards</h3>
      </div>
      <hr className="h-[1px] bg-gray-200 border-0" />
      <div className="px-4 flex flex-row items-start justify-center w-full h-full py-4 overflow-x-auto">
        <table className="table-auto w-full">
          <tbody>
            <tr className="m-2">
              <td className="text-end p-2">
                <label
                  htmlFor="csc_education"
                  className="text-gray-700 font-medium"
                >
                  Education
                </label>
              </td>
              <td className="text-start p-2">
                <input
                  type="text"
                  id="csc_education"
                  name="csc_education"
                  className="border border-gray-300 rounded-md px-3 py-2 bg-gray-100"
                  value=""
                  readOnly
                />
              </td>
            </tr>
            <tr className="m-2">
              <td className="text-end p-2">
                <label
                  htmlFor="csc_training"
                  className="text-gray-700 font-medium"
                >
                  Training
                </label>
              </td>
              <td className="text-start p-2">
                <input
                  type="text"
                  id="csc_training"
                  name="csc_training"
                  className="border border-gray-300 rounded-md px-3 py-2 bg-gray-100"
                  value=""
                  readOnly
                />
              </td>
            </tr>
            <tr className="m-2">
              <td className="text-end p-2">
                <label
                  htmlFor="csc_experience"
                  className="text-gray-700 font-medium"
                >
                  Experience
                </label>
              </td>
              <td className="text-start p-2">
                <input
                  type="text"
                  id="csc_experience"
                  name="csc_experience"
                  className="border border-gray-300 rounded-md px-3 py-2 bg-gray-100"
                  value=""
                  readOnly
                />
              </td>
            </tr>
            <tr className="m-2">
              <td className="text-end p-2">
                <label
                  htmlFor="csc_eligibility"
                  className="text-gray-700 font-medium"
                >
                  Eligibility
                </label>
              </td>
              <td className="text-start p-2">
                <input
                  type="text"
                  id="csc_eligibility"
                  name="csc_eligibility"
                  className="border border-gray-300 rounded-md px-3 py-2 bg-gray-100"
                  value=""
                  readOnly
                />
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </>
  );
}

export default QualificationStandard