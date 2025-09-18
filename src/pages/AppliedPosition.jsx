import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Pagination from "../components/ui/Pagination";
const tableData = [
  {
    id: 1,
    positionTitle: "Interpreter II",
    plantillaItemNumber: "NCIPB-INTER2-34-2008",
    summary:
      "Responsible for translating documents and meetings in multiple languages.",
    dateApplied: "06/12/2023",
    applicationStatus: "Pending",
  },
  {
    id: 2,
    positionTitle: "Software Engineer I",
    plantillaItemNumber: "NCIPB-SWENG1-12-2009",
    summary: "Develops and maintains web applications for internal use.",
    dateApplied: "07/01/2023",
    applicationStatus: "Under Review",
  },
  {
    id: 3,
    positionTitle: "Data Analyst",
    plantillaItemNumber: "NCIPB-DATA-45-2010",
    summary: "Analyzes data to provide insights for business decisions.",
    dateApplied: "08/05/2023",
    applicationStatus: "Approved",
  },
  {
    id: 4,
    positionTitle: "Project Manager",
    plantillaItemNumber: "NCIPB-PM-78-2011",
    summary: "Oversees project execution and team coordination.",
    dateApplied: "09/10/2023",
    applicationStatus: "Rejected",
  },
  {
    id: 5,
    positionTitle: "HR Specialist",
    plantillaItemNumber: "NCIPB-HR-23-2012",
    summary: "Manages recruitment and employee relations.",
    dateApplied: "10/01/2023",
    applicationStatus: "Pending",
  },
  {
    id: 6,
    positionTitle: "Interpreter I",
    plantillaItemNumber: "NCIPB-INTER1-56-2007",
    summary: "Provides translation services for regional offices.",
    dateApplied: "11/03/2023",
    applicationStatus: "Under Review",
  },
  {
    id: 7,
    positionTitle: "Network Administrator",
    plantillaItemNumber: "NCIPB-NET-89-2013",
    summary: "Maintains network infrastructure and security.",
    dateApplied: "12/01/2023",
    applicationStatus: "Approved",
  },
  {
    id: 8,
    positionTitle: "Marketing Coordinator",
    plantillaItemNumber: "NCIPB-MKT-34-2014",
    summary: "Plans and executes marketing campaigns.",
    dateApplied: "01/05/2024",
    applicationStatus: "Rejected",
  },
  {
    id: 9,
    positionTitle: "Financial Analyst",
    plantillaItemNumber: "NCIPB-FIN-67-2015",
    summary: "Prepares financial reports and forecasts.",
    dateApplied: "02/10/2024",
    applicationStatus: "Pending",
  },
  {
    id: 10,
    positionTitle: "Software Engineer II",
    plantillaItemNumber: "NCIPB-SWENG2-90-2016",
    summary: "Leads development of critical software systems.",
    dateApplied: "03/01/2024",
    applicationStatus: "Under Review",
  },
  {
    id: 11,
    positionTitle: "Operations Manager",
    plantillaItemNumber: "NCIPB-OPS-12-2017",
    summary: "Manages daily operations and process improvements.",
    dateApplied: "04/05/2024",
    applicationStatus: "Approved",
  },
  {
    id: 12,
    positionTitle: "Graphic Designer",
    plantillaItemNumber: "NCIPB-DESIGN-45-2018",
    summary: "Creates visual assets for branding and promotions.",
    dateApplied: "05/01/2024",
    applicationStatus: "Pending",
  },
];
const AppliedPosition = () => {
  const navigate = useNavigate();
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5); // Default to 5 items per page

  // Calculate the slice of data to display
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = tableData.slice(indexOfFirstItem, indexOfLastItem);

  // Handle items per page change
  const handleItemsPerPageChange = (e) => {
    setItemsPerPage(Number(e.target.value));
    setCurrentPage(1); // Reset to first page when items per page changes
  };
  return (
    <div className="w-full bg-[url('./assets/bg.svg')] bg-no-repeat bg-cover min-h-screen flex items-start justify-center">
      <div className="container mx-auto bg-white rounded-lg shadow-md p-4 my-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between w-full">
            <div>
              <h2 className="text-2xl font-semibold leading-tight mb-4">
                Applied Position
              </h2>
            </div>
            <div class="flex items-center py-2 overflow-x-auto whitespace-nowrap justify-end">
              <Link to="/" class="text-gray-600">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  class="w-5 h-5"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
                </svg>
              </Link>

              <span class="mx-5 text-gray-700  rtl:-scale-x-100">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  class="w-5 h-5"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fill-rule="evenodd"
                    d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
                    clip-rule="evenodd"
                  />
                </svg>
              </span>
              <p class="text-primary  hover:underline">Applied Position</p>
            </div>
          </div>
          <div className="my-2 flex sm:flex-row flex-col">
            <div className="flex flex-row mb-1 sm:mb-0">
              <div className="relative">
                <select
                  value={itemsPerPage}
                  onChange={handleItemsPerPageChange}
                  className="appearance-none h-full rounded-l border block w-full bg-white border-gray-300 text-gray-700 py-2 px-4 pr-8 leading-tight focus:outline-none focus:bg-white focus:border-gray-500"
                >
                  <option value={5}>5</option>
                  <option value={10}>10</option>
                  <option value={20}>20</option>
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                  <svg
                    className="fill-current h-4 w-4"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
                  </svg>
                </div>
              </div>
              <div className="relative">
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                  <svg
                    className="fill-current h-4 w-4"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
                  </svg>
                </div>
              </div>
            </div>
            <div className="block relative">
              <span className="h-full absolute inset-y-0 left-0 flex items-center pl-2">
                <svg
                  viewBox="0 0 24 24"
                  className="h-4 w-4 fill-current text-gray-500"
                >
                  <path d="M10 4a6 6 0 100 12 6 6 0 000-12zm-8 6a8 8 0 1114.32 4.906l5.387 5.387a1 1 0 01-1.414 1.414l-5.387-5.387A8 8 0 012 10z"></path>
                </svg>
              </span>
              <input
                placeholder="Search"
                className="appearance-none rounded-r rounded-l sm:rounded-l-none border border-gray-300 border-b block pl-8 pr-6 py-2 w-full bg-white text-sm placeholder-gray-400 text-gray-700 focus:bg-white focus:placeholder-gray-600 focus:text-gray-700 focus:outline-none"
              />
            </div>
          </div>
          <div className="-mx-4 sm:-mx-8 px-4 sm:px-8 py-4 overflow-x-auto">
            <div className="inline-block min-w-full shadow rounded-lg overflow-hidden">
              <table className="min-w-full leading-normal">
                <thead>
                  <tr>
                    <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      Position Title
                    </th>
                    <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      Plantilla Item Number
                    </th>
                    <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      Summary
                    </th>
                    <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      Date Applied
                    </th>
                    <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      Application Status
                    </th>
                    <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      Withdraw
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {currentItems.map((item) => (
                    <tr key={item.id}>
                      <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                        <p className="text-gray-900 whitespace-no-wrap">
                          {item.positionTitle}
                        </p>
                      </td>
                      <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                        <p className="text-gray-900 whitespace-no-wrap">
                          {item.plantillaItemNumber}
                        </p>
                      </td>
                      <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                        <p className="text-gray-900 whitespace-no-wrap">
                          {item.summary}
                        </p>
                      </td>
                      <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                        <p className="text-gray-900 whitespace-no-wrap">
                          {item.dateApplied}
                        </p>
                      </td>
                      <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                        <p className="text-gray-900 whitespace-no-wrap">
                          {item.applicationStatus}
                        </p>
                      </td>
                      <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                        <button
                          onClick={() => navigate(`/details/${item.id}`)}
                          className="bg-primary text-white border border-gray-700 px-4 py-2 rounded-md hover:bg-primary/90"
                        >
                          Withdraw
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div className="px-5 py-5 bg-white flex flex-col xs:flex-row items-center xs:justify-between">
                <span className="text-xs xs:text-sm text-gray-900">
                  Showing {indexOfFirstItem + 1} to{" "}
                  {Math.min(indexOfLastItem, tableData.length)} of{" "}
                  {tableData.length} Entries
                </span>
                <Pagination
                  totalItems={tableData.length}
                  itemsPerPage={itemsPerPage}
                  currentPage={currentPage}
                  onPageChange={setCurrentPage}
                />
              </div>
            </div>
          </div>

      </div>
    </div>
  );
};

export default AppliedPosition;
