import AttachFileIcon from "@mui/icons-material/AttachFile";

const Others = ({ setIsCurrentTab }) => {
  function setIsCurrentTabHandlerNext() {
    setIsCurrentTab(8);
  }
  function setIsCurrentTabHandlerBack() {
    setIsCurrentTab(5);
  }
  return (
    <div className="min-h-[400px] w-full flex flex-col justify-start items-start gap-4">
      <div className="relative flex flex-col w-full h-full overflow-auto text-gray-700 bg-white shadow-md rounded-xs bg-clip-border">
        <table className="w-full table-auto">
          <thead>
            <tr>
              <th className="p-4 border border-gray-300 bg-gray-100">
                <p className="block text-sm antialiased font-semibold text-gray-900 leading-none text-center">
                  Questions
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
                  If Yes, provide details
                </p>
              </th>
              <th className="p-4 border border-gray-300 bg-gray-100">
                <p className="block text-sm antialiased font-semibold text-gray-900 leading-none text-center">
                  Attachment
                </p>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="p-2 border border-gray-300">
                <p className="block text-sm antialiased font-normal leading-normal text-blue-gray-900">
                  Are you ralated by consanguinity or affinity to the appointing
                  or recommending authority, or ot chief of bureau or office or
                  to the person who has immediate supervision over you in the
                  Office, Bureau or Department where you will be appointed, (a)
                  within the third degree;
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
                <textarea
                  className="border border-gray-100 rounded-md"
                  name=""
                  id=""
                  rows="1"
                ></textarea>
              </td>
              <td className="p-2 border border-gray-300">
                <button className="px-4 py-1 rounded-md bg-transparent hover:bg-gray-100">
                  <AttachFileIcon />
                </button>
              </td>
            </tr>
            <tr>
              <td className="p-2 border border-gray-300">
                <p className="block text-sm antialiased font-normal leading-normal text-blue-gray-900">
                  Are you ralated by consanguinity or affinity to the appointing
                  or recommending authority, or ot chief of bureau or office or
                  to the person who has immediate supervision over you in the
                  Office, Bureau or Department where you will be appointed, (b)
                  within the fourth degree (for Local Government Unit - Career
                  Employees)?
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
                <textarea
                  className="border border-gray-100 rounded-md"
                  name=""
                  id=""
                  rows="1"
                ></textarea>
              </td>
              <td className="p-2 border border-gray-300">
                <button className="px-4 py-1 rounded-md bg-transparent hover:bg-gray-100">
                  <AttachFileIcon />
                </button>
              </td>
            </tr>
            <tr>
              <td className="p-2 border border-gray-300">
                <p className="block text-sm antialiased font-normal leading-normal text-blue-gray-900">
                  Have you ever been found guilty of any administrative offense?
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
                <textarea
                  className="border border-gray-100 rounded-md"
                  name=""
                  id=""
                  rows="1"
                ></textarea>
              </td>
              <td className="p-2 border border-gray-300">
                <button className="px-4 py-1 rounded-md bg-transparent hover:bg-gray-100">
                  <AttachFileIcon />
                </button>
              </td>
            </tr>
            <tr>
              <td className="p-2 border border-gray-300">
                <p className="block text-sm antialiased font-normal leading-normal text-blue-gray-900">
                  Have you been criminally charged before any court?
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
                <textarea
                  className="border border-gray-100 rounded-md"
                  name=""
                  id=""
                  rows="1"
                ></textarea>
              </td>
              <td className="p-2 border border-gray-300">
                <button className="px-4 py-1 rounded-md bg-transparent hover:bg-gray-100">
                  <AttachFileIcon />
                </button>
              </td>
            </tr>
            <tr>
              <td className="p-2 border border-gray-300">
                <p className="block text-sm antialiased font-normal leading-normal text-blue-gray-900">
                  Have you ever been convicted of any crime or violation of any
                  law, decree, ordinance or regulation by any court or tribunal?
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
                <textarea
                  className="border border-gray-100 rounded-md"
                  name=""
                  id=""
                  rows="1"
                ></textarea>
              </td>
              <td className="p-2 border border-gray-300">
                <button className="px-4 py-1 rounded-md bg-transparent hover:bg-gray-100">
                  <AttachFileIcon />
                </button>
              </td>
            </tr>
            <tr>
              <td className="p-2 border border-gray-300">
                <p className="block text-sm antialiased font-normal leading-normal text-blue-gray-900">
                  Have you ever been separated from the service in any of the
                  following modes: resignation, retirement, dropped from the
                  rolls, dismissal, termination, end of term, finished contract
                  or phased out (abolition) in the public or private sector?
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
                <textarea
                  className="border border-gray-100 rounded-md"
                  name=""
                  id=""
                  rows="1"
                ></textarea>
              </td>
              <td className="p-2 border border-gray-300">
                <button className="px-4 py-1 rounded-md bg-transparent hover:bg-gray-100">
                  <AttachFileIcon />
                </button>
              </td>
            </tr>
            <tr>
              <td className="p-2 border border-gray-300">
                <p className="block text-sm antialiased font-normal leading-normal text-blue-gray-900">
                  Have you ever been a candidate in a national or local election
                  held within the last year (except Barangay election)?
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
                <textarea
                  className="border border-gray-100 rounded-md"
                  name=""
                  id=""
                  rows="1"
                ></textarea>
              </td>
              <td className="p-2 border border-gray-300">
                <button className="px-4 py-1 rounded-md bg-transparent hover:bg-gray-100">
                  <AttachFileIcon />
                </button>
              </td>
            </tr>
            <tr>
              <td className="p-2 border border-gray-300">
                <p className="block text-sm antialiased font-normal leading-normal text-blue-gray-900">
                  Have you resigned from the government service during the three
                  (3)-month period before the last election to promote/actively
                  campaign for a national or local candidate?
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
                <textarea
                  className="border border-gray-100 rounded-md"
                  name=""
                  id=""
                  rows="1"
                ></textarea>
              </td>
              <td className="p-2 border border-gray-300">
                <button className="px-4 py-1 rounded-md bg-transparent hover:bg-gray-100">
                  <AttachFileIcon />
                </button>
              </td>
            </tr>
            <tr>
              <td className="p-2 border border-gray-300">
                <p className="block text-sm antialiased font-normal leading-normal text-blue-gray-900">
                  Have you acquired the status of an immigrant or permanent
                  resident of another country?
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
                <textarea
                  className="border border-gray-100 rounded-md"
                  name=""
                  id=""
                  rows="1"
                ></textarea>
              </td>
              <td className="p-2 border border-gray-300">
                <button className="px-4 py-1 rounded-md bg-transparent hover:bg-gray-100">
                  <AttachFileIcon />
                </button>
              </td>
            </tr>
            <tr>
              <td className="p-2 border border-gray-300">
                <p className="block text-sm antialiased font-normal leading-normal text-blue-gray-900">
                  Pursuant to Indigenous People's Act (RA 8371), are you a
                  member of any indigenous group?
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
                <textarea
                  className="border border-gray-100 rounded-md"
                  name=""
                  id=""
                  rows="1"
                ></textarea>
              </td>
              <td className="p-2 border border-gray-300">
                <button className="px-4 py-1 rounded-md bg-transparent hover:bg-gray-100">
                  <AttachFileIcon />
                </button>
              </td>
            </tr>
            <tr>
              <td className="p-2 border border-gray-300">
                <p className="block text-sm antialiased font-normal leading-normal text-blue-gray-900">
                  Pursuant to Magna Carta for Disabled Persons (RA 7277), are
                  you a person with disability?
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
                <textarea
                  className="border border-gray-100 rounded-md"
                  name=""
                  id=""
                  rows="1"
                ></textarea>
              </td>
              <td className="p-2 border border-gray-300">
                <button className="px-4 py-1 rounded-md bg-transparent hover:bg-gray-100">
                  <AttachFileIcon />
                </button>
              </td>
            </tr>
            <tr>
              <td className="p-2 border border-gray-300">
                <p className="block text-sm antialiased font-normal leading-normal text-blue-gray-900">
                  Pursuant to Solo Parents Welfare Act of 2000 (RA 8972), are
                  you a solo parent?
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
                <textarea
                  className="border border-gray-100 rounded-md"
                  name=""
                  id=""
                  rows="1"
                ></textarea>
              </td>
              <td className="p-2 border border-gray-300">
                <button className="px-4 py-1 rounded-md bg-transparent hover:bg-gray-100">
                  <AttachFileIcon />
                </button>
              </td>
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
          onClick={setIsCurrentTabHandlerNext}
          className="border border-gray-300 px-4 py-1 rounded-md bg-green-400 hover:bg-green-500 w-[180px]"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default Others;
