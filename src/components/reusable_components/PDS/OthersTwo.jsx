import FileUploadIcon from "@mui/icons-material/FileUpload";
import SubmitModal from "./Modals/SubmitModal";
import EmailModal from "./Modals/EmailModal";
import { useState } from "react";
import { ToastContainer } from "react-toastify";

const OthersTwo = () => {
    const [isOpenSubmitModal, setIsOpenSubmitModal] = useState("submit_status_closed");
  function setIsCurrentTabHandlerBack({ setIsCurrentTab }) {
    setIsCurrentTab(6);
  }

  function SubmitModalHandler() {
    setIsOpenSubmitModal("submit_status_open");
  }
  return (
    <div className="min-h-[400px] w-full flex flex-col justify-start items-start gap-4">
      {/* Same as */}
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
      <div className="relative flex flex-col w-full h-full overflow-auto text-gray-700 bg-white shadow-md rounded-xs bg-clip-border">
        <div className="p-4 w-full text-start">
          <p className="ml-2 text-sm">
            <span className="font-semibold">
              Primary Documentary Requirements
            </span>{" "}
            (<i>All attachments must be in PDF format.</i>)
          </p>
        </div>
        <div className="w-full">
          <table className="w-full table-auto">
            <tbody>
              <tr className="m-2">
                <td className="text-end p-2">
                  <p className="text-gray-700 font-medium">
                    *Letter of Intent <FileUploadIcon />
                  </p>
                </td>
                <td className="text-start p-2">
                  <input
                    type="file"
                    className="ml-4 p-1 w-[400px] text-slate-500 text-sm rounded-md leading-6 file:bg-gray-200 file:text-gray-700 file:font-semibold file:border-none file:px-4 file:py-1 file:mr-6 file:rounded-md hover:file:bg-gray-100 border border-gray-300"
                  />
                </td>
              </tr>
              <tr className="m-2">
                <td className="text-end p-2">
                  <p className="text-gray-700 font-medium">
                    *Personal Data Sheet <br />{" "}
                    <span className="text-xs">(CSC Form No. 212) </span>{" "}
                    <FileUploadIcon />
                  </p>
                </td>
                <td className="text-start p-2">
                  <input
                    type="file"
                    className="ml-4 p-1 w-[400px] text-slate-500 text-sm rounded-md leading-6 file:bg-gray-200 file:text-gray-700 file:font-semibold file:border-none file:px-4 file:py-1 file:mr-6 file:rounded-md hover:file:bg-gray-100 border border-gray-300"
                  />
                </td>
              </tr>
              <tr className="m-2">
                <td className="text-end p-2">
                  <p className="text-gray-700 font-medium">
                    *Work Experience Sheet <br />{" "}
                    <span className="text-xs">
                      (Attachment to CSC Form No. 212){" "}
                    </span>{" "}
                    <FileUploadIcon />
                  </p>
                </td>
                <td className="text-start p-2">
                  <input
                    type="file"
                    className="ml-4 p-1 w-[400px] text-slate-500 text-sm rounded-md leading-6 file:bg-gray-200 file:text-gray-700 file:font-semibold file:border-none file:px-4 file:py-1 file:mr-6 file:rounded-md hover:file:bg-gray-100 border border-gray-300"
                  />
                </td>
              </tr>
              <tr className="m-2">
                <td className="text-end p-2">
                  <p className="text-gray-700 font-medium">
                    *Transcript of Records
                    <FileUploadIcon />
                  </p>
                </td>
                <td className="text-start p-2">
                  <input
                    type="file"
                    className="ml-4 p-1 w-[400px] text-slate-500 text-sm rounded-md leading-6 file:bg-gray-200 file:text-gray-700 file:font-semibold file:border-none file:px-4 file:py-1 file:mr-6 file:rounded-md hover:file:bg-gray-100 border border-gray-300"
                  />
                </td>
              </tr>
              <tr className="m-2">
                <td className="text-end p-2">
                  <p className="text-gray-700 font-medium">
                    *Eligibility Certificate or PRC/ IBP License
                    <FileUploadIcon />
                  </p>
                </td>
                <td className="text-start p-2">
                  <input
                    type="file"
                    className="ml-4 p-1 w-[400px] text-slate-500 text-sm rounded-md leading-6 file:bg-gray-200 file:text-gray-700 file:font-semibold file:border-none file:px-4 file:py-1 file:mr-6 file:rounded-md hover:file:bg-gray-100 border border-gray-300"
                  />
                </td>
              </tr>
              <tr className="m-2">
                <td className="text-end p-2">
                  <p className="text-gray-700 font-medium">
                    *Latest Division/Individual Performance <br />
                    Commitment Review Form
                    <FileUploadIcon />
                  </p>
                </td>
                <td className="text-start p-2">
                  <input
                    type="file"
                    className="ml-4 p-1 w-[400px] text-slate-500 text-sm rounded-md leading-6 file:bg-gray-200 file:text-gray-700 file:font-semibold file:border-none file:px-4 file:py-1 file:mr-6 file:rounded-md hover:file:bg-gray-100 border border-gray-300"
                  />
                </td>
              </tr>
              <tr className="m-2">
                <td className="text-end p-2">
                  <p className="text-gray-700 font-medium">
                    *One (1) 3.5cm x 4.5c, (Passport Size) <br />{" "}
                    <span className="text-xs">
                      colored ID picture taken within the past six (6) months
                    </span>{" "}
                    <FileUploadIcon />
                  </p>
                </td>
                <td className="text-start p-2">
                  <input
                    type="file"
                    className="ml-4 p-1 w-[400px] text-slate-500 text-sm rounded-md leading-6 file:bg-gray-200 file:text-gray-700 file:font-semibold file:border-none file:px-4 file:py-1 file:mr-6 file:rounded-md hover:file:bg-gray-100 border border-gray-300"
                  />
                </td>
              </tr>
              <tr className="m-2">
                <td className="text-end p-2">
                  <p className="text-gray-700 font-medium">
                    *Certificates of seminars/ trainings attended
                    <FileUploadIcon />
                  </p>
                </td>
                <td className="text-start p-2">
                  <input
                    type="file"
                    className="ml-4 p-1 w-[400px] text-slate-500 text-sm rounded-md leading-6 file:bg-gray-200 file:text-gray-700 file:font-semibold file:border-none file:px-4 file:py-1 file:mr-6 file:rounded-md hover:file:bg-gray-100 border border-gray-300"
                  />
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <table className="w-full table-auto">
          <thead>
            <tr>
              <th className="p-4 border border-gray-300 bg-gray-100">
                <p className="block text-sm antialiased font-semibold text-gray-900 leading-none text-center">
                  <span className="font-semibold">Additional Requirements</span>{" "}
                  (All attachments must be in PDF format.)
                </p>
              </th>
              <th className="p-4 border border-gray-300 bg-gray-100">
                <p className="block text-sm antialiased font-semibold text-gray-900 leading-none text-center">
                  Yes
                </p>
              </th>
              <th className="p-4 border border-gray-300 bg-gray-100">
                <p className="block text-sm antialiased font-semibold text-gray-900 leading-none text-center">
                  No
                </p>
              </th>
              <th className="p-4 border border-gray-300 bg-gray-100">
                <p className="block text-sm antialiased font-semibold text-gray-900 leading-none text-center">
                  Upload
                </p>
              </th>
              <th className="p-4 border border-gray-300 bg-gray-100">
                <p className="block text-sm antialiased font-semibold text-gray-900 leading-none text-center">
                  File
                </p>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="p-2 border border-gray-300">
                <p className="block text-sm antialiased font-normal leading-normal text-blue-gray-900">
                  Are you previously employed with government agency? If YES,
                  please attach Service Record.*
                </p>
              </td>
              <td className="p-2 border border-gray-300">
                <label className="flex items-center cursor-pointer relative justify-center">
                  <input
                    type="checkbox"
                    className="peer h-5 w-5 cursor-pointer transition-all appearance-none rounded shadow hover:shadow-md border border-slate-300 checked:bg-green-800 checked:border-gray-500"
                    id="check2"
                  />
                  <span className="absolute text-white opacity-0 peer-checked:opacity-100 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-3.5 w-3.5"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                      stroke="currentColor"
                      strokeWidth="1"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      ></path>
                    </svg>
                  </span>
                </label>
              </td>
              <td className="p-2 border border-gray-300">
                <label className="flex items-center cursor-pointer relative justify-center">
                  <input
                    type="checkbox"
                    className="peer h-5 w-5 cursor-pointer transition-all appearance-none rounded shadow hover:shadow-md border border-slate-300 checked:bg-green-800 checked:border-gray-500"
                    id="check2"
                  />
                  <span className="absolute text-white opacity-0 peer-checked:opacity-100 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-3.5 w-3.5"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                      stroke="currentColor"
                      strokeWidth="1"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      ></path>
                    </svg>
                  </span>
                </label>
              </td>
              <td className="p-2 border border-gray-300">
                <button className="px-4 py-1 rounded-md bg-transparent hover:bg-gray-100">
                  <FileUploadIcon />
                </button>
              </td>
              <td className="p-2 border border-gray-300"></td>
            </tr>
            <tr>
              <td className="p-2 border border-gray-300">
                <p className="block text-sm antialiased font-normal leading-normal text-blue-gray-900">
                  Are you previously employed in a Plantilla position? If YES,
                  please attach Individual Performance Commitment Review
                  (IPCR).*
                </p>
              </td>
              <td className="p-2 border border-gray-300">
                <label className="flex items-center cursor-pointer relative justify-center">
                  <input
                    type="checkbox"
                    className="peer h-5 w-5 cursor-pointer transition-all appearance-none rounded shadow hover:shadow-md border border-slate-300 checked:bg-green-800 checked:border-gray-500"
                    id="check2"
                  />
                  <span className="absolute text-white opacity-0 peer-checked:opacity-100 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-3.5 w-3.5"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                      stroke="currentColor"
                      strokeWidth="1"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      ></path>
                    </svg>
                  </span>
                </label>
              </td>
              <td className="p-2 border border-gray-300">
                <label className="flex items-center cursor-pointer relative justify-center">
                  <input
                    type="checkbox"
                    className="peer h-5 w-5 cursor-pointer transition-all appearance-none rounded shadow hover:shadow-md border border-slate-300 checked:bg-green-800 checked:border-gray-500"
                    id="check2"
                  />
                  <span className="absolute text-white opacity-0 peer-checked:opacity-100 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-3.5 w-3.5"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                      stroke="currentColor"
                      strokeWidth="1"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      ></path>
                    </svg>
                  </span>
                </label>
              </td>
              <td className="p-2 border border-gray-300">
                <button className="px-4 py-1 rounded-md bg-transparent hover:bg-gray-100">
                  <FileUploadIcon />
                </button>
              </td>
              <td className="p-2 border border-gray-300"></td>
            </tr>
            <tr>
              <td className="p-2 border border-gray-300">
                <p className="block text-sm antialiased font-normal leading-normal text-blue-gray-900">
                  Are you previously employed in a Non-Plantilla position? If
                  YES, please attach Performance Evaluation/Report.*
                </p>
              </td>
              <td className="p-2 border border-gray-300">
                <label className="flex items-center cursor-pointer relative justify-center">
                  <input
                    type="checkbox"
                    className="peer h-5 w-5 cursor-pointer transition-all appearance-none rounded shadow hover:shadow-md border border-slate-300 checked:bg-green-800 checked:border-gray-500"
                    id="check2"
                  />
                  <span className="absolute text-white opacity-0 peer-checked:opacity-100 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-3.5 w-3.5"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                      stroke="currentColor"
                      strokeWidth="1"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      ></path>
                    </svg>
                  </span>
                </label>
              </td>
              <td className="p-2 border border-gray-300">
                <label className="flex items-center cursor-pointer relative justify-center">
                  <input
                    type="checkbox"
                    className="peer h-5 w-5 cursor-pointer transition-all appearance-none rounded shadow hover:shadow-md border border-slate-300 checked:bg-green-800 checked:border-gray-500"
                    id="check2"
                  />
                  <span className="absolute text-white opacity-0 peer-checked:opacity-100 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-3.5 w-3.5"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                      stroke="currentColor"
                      strokeWidth="1"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      ></path>
                    </svg>
                  </span>
                </label>
              </td>
              <td className="p-2 border border-gray-300">
                <button className="px-4 py-1 rounded-md bg-transparent hover:bg-gray-100">
                  <FileUploadIcon />
                </button>
              </td>
              <td className="p-2 border border-gray-300"></td>
            </tr>
            <tr>
              <td className="p-2 border border-gray-300">
                <p className="block text-sm antialiased font-normal leading-normal text-blue-gray-900">
                  Are you currenltly employed in private sector? If YES, please
                  attach Performance Appraisal Report *
                </p>
              </td>
              <td className="p-2 border border-gray-300">
                <label className="flex items-center cursor-pointer relative justify-center">
                  <input
                    type="checkbox"
                    className="peer h-5 w-5 cursor-pointer transition-all appearance-none rounded shadow hover:shadow-md border border-slate-300 checked:bg-green-800 checked:border-gray-500"
                    id="check2"
                  />
                  <span className="absolute text-white opacity-0 peer-checked:opacity-100 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-3.5 w-3.5"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                      stroke="currentColor"
                      strokeWidth="1"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      ></path>
                    </svg>
                  </span>
                </label>
              </td>
              <td className="p-2 border border-gray-300">
                <label className="flex items-center cursor-pointer relative justify-center">
                  <input
                    type="checkbox"
                    className="peer h-5 w-5 cursor-pointer transition-all appearance-none rounded shadow hover:shadow-md border border-slate-300 checked:bg-green-800 checked:border-gray-500"
                    id="check2"
                  />
                  <span className="absolute text-white opacity-0 peer-checked:opacity-100 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-3.5 w-3.5"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                      stroke="currentColor"
                      strokeWidth="1"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      ></path>
                    </svg>
                  </span>
                </label>
              </td>
              <td className="p-2 border border-gray-300">
                <button className="px-4 py-1 rounded-md bg-transparent hover:bg-gray-100">
                  <FileUploadIcon />
                </button>
              </td>
              <td className="p-2 border border-gray-300"></td>
            </tr>
          </tbody>
        </table>
      </div>
      <div className="flex flex-col xl:flex-row justify-center xl:justify-between items-center w-full gap-4">
        <button
          onClick={setIsCurrentTabHandlerBack}
          className="border border-gray-300 px-4 py-1 rounded-md bg-red-400 hover:bg-red-500 w-[180px]"
        >
          Back
        </button>
        <button
          onClick={SubmitModalHandler}
          className="border border-gray-300 px-4 py-1 rounded-md bg-green-400 hover:bg-green-500 w-[180px]"
        >
          Submit
        </button>
      </div>
      <SubmitModal
        isOpenSubmitModal={isOpenSubmitModal}
        setIsOpenSubmitModal={setIsOpenSubmitModal}
      />
      <EmailModal
        isOpenSubmitModal={isOpenSubmitModal}
        setIsOpenSubmitModal={setIsOpenSubmitModal}
      />
    </div>
  );
};

export default OthersTwo;
