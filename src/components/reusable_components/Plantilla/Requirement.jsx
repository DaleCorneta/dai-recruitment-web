import ArrowRightIcon from '@mui/icons-material/ArrowRight';
const Requirement = () => {
  return (
    <div>
      <div className="p-4">
        <h3 className="text-xl font-bold">Requirements</h3>
      </div>
      <hr className="h-[1px] bg-gray-200 border-0" />
      <div className="p-4 flex flex-row items-start justify-center w-full h-full py-4">
        <table className="table-auto w-full h-full">
          <tbody>
            <tr className="m-2">
              <td className="text-start p-2 border-gray-300 border-b">
                <p className="text-gray-700 font-medium inline-block">
                  <ArrowRightIcon className="text-gray-400 mr-2" />
                   LETTER OF INTENT
                </p>
              </td>
            </tr>
            <tr className="m-2">
              <td className="text-start p-2 border-gray-300 border-b">
                <p className="text-gray-700 font-medium inline-block">
                  <ArrowRightIcon className="text-gray-400 mr-2" />
                  LATEST APPOINTMENT / CERTIFICATE OF EMPLOYMENT / SERVICE
                  RECORD
                </p>
              </td>
            </tr>
            <tr className="m-2">
              <td className="text-start p-2 border-gray-300 border-b">
                <p className="text-gray-700 font-medium inline-block">
                  <ArrowRightIcon className="text-gray-400 mr-2" />
                  PERSONAL DATA SHEET CSC FORM NO. 212
                </p>
              </td>
            </tr>
            <tr className="m-2">
              <td className="text-start p-2 border-gray-300 border-b">
                <p className="text-gray-700 font-medium inline-block">
                  <ArrowRightIcon className="text-gray-400 mr-2" />
                  WORK EXPERIENCE SHEET (ATTACHMENT TO CSC FORM NO. 212)
                </p>
              </td>
            </tr>
            <tr className="m-2">
              <td className="text-start p-2 border-gray-300 border-b">
                <p className="text-gray-700 font-medium inline-block">
                  <ArrowRightIcon className="text-gray-400 mr-2" />
                  TRANSCRIPT OF RECORDS (TOR)
                </p>
              </td>
            </tr>
            <tr className="m-2">
              <td className="text-start p-2 border-gray-300 border-b">
                <p className="text-gray-700 font-medium inline-block">
                  <ArrowRightIcon className="text-gray-400 mr-2" />
                  CERTIFICATE OF SEMINARS/TRAINING ATTENDED
                </p>
              </td>
            </tr>
            <tr className="m-2">
              <td className="text-start p-2 border-gray-300 border-b">
                <p className="text-gray-700 font-medium inline-block">
                  <ArrowRightIcon className="text-gray-400 mr-2" />PROOF OF ELIGIBILTY</p>
              </td>
            </tr>
            <tr className="m-2">
              <td className="text-start p-2 border-gray-300 border-b">
                <p className="text-gray-700 font-medium inline-block">
                  <ArrowRightIcon className="text-gray-400 mr-2" />
                  INDIVIDUAL PERFORMANCE COMMITMENT REVIEW (IPCR) (IF EMPLOYED
                  IN THE GOVERNMENT ONLY)
                </p>
              </td>
            </tr>
            <tr className="m-2">
              <td className="text-start p-2 border-gray-300 border-b">
                <p className="text-gray-700 font-medium inline-block">
                  <ArrowRightIcon className="text-gray-400 mr-2" />
                  LATEST PERFORMACE EVALUATION FORM/RATING FOR THOSE WITH WORK
                  EXPERIENCE IN THE PRIVATE SECTOR
                </p>
              </td>
            </tr>
            <tr className="m-2">
              <td className="text-start p-2 border-gray-300 border-b">
                <p className="text-gray-700 font-medium inline-block">
                  <ArrowRightIcon className="text-gray-400 mr-2" />
                  ONE (1) 3.5 CM X 4.5 (PASSPORT SIZE) COLORED PHOTO TAKEN WITH
                  THE PAST 6 MONTHS
                </p>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Requirement;
