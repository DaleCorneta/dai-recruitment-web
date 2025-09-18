import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Pagination from "../components/ui/Pagination";
import { Link } from "react-router-dom";

const tableData = [
  {
    id: 1,
    jobTitle: "Interpreter II",
    plantillaItemNumber: "NCIPB-INTER2-34-2008",
    placeOfAssignment: "NCIP-CO-LAO-PAD",
    dateOfPublication: "06/12/2023",
    dateOfSubmission: "06/23/2023",
  },
  {
    id: 2,
    jobTitle: "Software Engineer I",
    plantillaItemNumber: "NCIPB-SWENG1-12-2009",
    placeOfAssignment: "NCIP-IT-DEV",
    dateOfPublication: "07/01/2023",
    dateOfSubmission: "07/15/2023",
  },
  {
    id: 3,
    jobTitle: "Data Analyst",
    plantillaItemNumber: "NCIPB-DATA-45-2010",
    placeOfAssignment: "NCIP-ANALYTICS",
    dateOfPublication: "08/05/2023",
    dateOfSubmission: "08/20/2023",
  },
  {
    id: 4,
    jobTitle: "Project Manager",
    plantillaItemNumber: "NCIPB-PM-78-2011",
    placeOfAssignment: "NCIP-PROJ-MGMT",
    dateOfPublication: "09/10/2023",
    dateOfSubmission: "09/25/2023",
  },
  {
    id: 5,
    jobTitle: "HR Specialist",
    plantillaItemNumber: "NCIPB-HR-23-2012",
    placeOfAssignment: "NCIP-HR-DEPT",
    dateOfPublication: "10/01/2023",
    dateOfSubmission: "10/15/2023",
  },
  {
    id: 6,
    jobTitle: "Interpreter I",
    plantillaItemNumber: "NCIPB-INTER1-56-2007",
    placeOfAssignment: "NCIP-CO-LAO-PAD",
    dateOfPublication: "11/03/2023",
    dateOfSubmission: "11/18/2023",
  },
  {
    id: 7,
    jobTitle: "Network Administrator",
    plantillaItemNumber: "NCIPB-NET-89-2013",
    placeOfAssignment: "NCIP-IT-OPS",
    dateOfPublication: "12/01/2023",
    dateOfSubmission: "12/15/2023",
  },
  {
    id: 8,
    jobTitle: "Marketing Coordinator",
    plantillaItemNumber: "NCIPB-MKT-34-2014",
    placeOfAssignment: "NCIP-MARKETING",
    dateOfPublication: "01/05/2024",
    dateOfSubmission: "01/20/2024",
  },
  {
    id: 9,
    jobTitle: "Financial Analyst",
    plantillaItemNumber: "NCIPB-FIN-67-2015",
    placeOfAssignment: "NCIP-FINANCE",
    dateOfPublication: "02/10/2024",
    dateOfSubmission: "02/25/2024",
  },
  {
    id: 10,
    jobTitle: "Software Engineer II",
    plantillaItemNumber: "NCIPB-SWENG2-90-2016",
    placeOfAssignment: "NCIP-IT-DEV",
    dateOfPublication: "03/01/2024",
    dateOfSubmission: "03/15/2024",
  },
  {
    id: 11,
    jobTitle: "Operations Manager",
    plantillaItemNumber: "NCIPB-OPS-12-2017",
    placeOfAssignment: "NCIP-OPERATIONS",
    dateOfPublication: "04/05/2024",
    dateOfSubmission: "04/20/2024",
  },
  {
    id: 12,
    jobTitle: "Graphic Designer",
    plantillaItemNumber: "NCIPB-DESIGN-45-2018",
    placeOfAssignment: "NCIP-CREATIVE",
    dateOfPublication: "05/01/2024",
    dateOfSubmission: "05/15/2024",
  },
  {
    id: 13,
    jobTitle: "Customer Support Lead",
    plantillaItemNumber: "NCIPB-CUST-78-2019",
    placeOfAssignment: "NCIP-CUST-SERV",
    dateOfPublication: "06/10/2024",
    dateOfSubmission: "06/25/2024",
  },
  {
    id: 14,
    jobTitle: "Database Administrator",
    plantillaItemNumber: "NCIPB-DBA-23-2020",
    placeOfAssignment: "NCIP-IT-OPS",
    dateOfPublication: "07/01/2024",
    dateOfSubmission: "07/15/2024",
  },
  {
    id: 15,
    jobTitle: "Compliance Officer",
    plantillaItemNumber: "NCIPB-COMP-56-2021",
    placeOfAssignment: "NCIP-LEGAL",
    dateOfPublication: "08/05/2024",
    dateOfSubmission: "08/20/2024",
  },
  {
    id: 16,
    jobTitle: "UX Designer",
    plantillaItemNumber: "NCIPB-UX-89-2022",
    placeOfAssignment: "NCIP-CREATIVE",
    dateOfPublication: "09/01/2024",
    dateOfSubmission: "09/15/2024",
  },
  {
    id: 17,
    jobTitle: "Interpreter III",
    plantillaItemNumber: "NCIPB-INTER3-34-2023",
    placeOfAssignment: "NCIP-CO-LAO-PAD",
    dateOfPublication: "10/10/2024",
    dateOfSubmission: "10/25/2024",
  },
  {
    id: 18,
    jobTitle: "Security Analyst",
    plantillaItemNumber: "NCIPB-SEC-67-2024",
    placeOfAssignment: "NCIP-IT-SEC",
    dateOfPublication: "11/01/2024",
    dateOfSubmission: "11/15/2024",
  },
  {
    id: 19,
    jobTitle: "Training Coordinator",
    plantillaItemNumber: "NCIPB-TRAIN-12-2025",
    placeOfAssignment: "NCIP-HR-DEPT",
    dateOfPublication: "12/05/2024",
    dateOfSubmission: "12/20/2024",
  },
  {
    id: 20,
    jobTitle: "Product Manager",
    plantillaItemNumber: "NCIPB-PROD-45-2026",
    placeOfAssignment: "NCIP-PROJ-MGMT",
    dateOfPublication: "01/01/2025",
    dateOfSubmission: "01/15/2025",
  },
];
const Position = () => {
  const {plantilla_type} = useParams();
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
              {plantilla_type} Vacancy List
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
            <p class="text-primary  hover:underline">Plantilla Vacancy List</p>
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
              <select className="h-full rounded-r border-t sm:rounded-r-none sm:border-r-0 border-r border-b block appearance-none w-full bg-white border-gray-300 text-gray-700 py-2 px-4 pr-8 leading-tight focus:outline-none focus:border-l focus:border-r focus:bg-white focus:border-gray-500">
                <option>Plantilla Positions</option>
                <option>Non-Plantilla Positions</option>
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
                    View to Apply
                  </th>
                  <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Position Title
                  </th>
                  <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Plantilla Item Number
                  </th>
                  <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Place of Assignment
                  </th>
                  <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Date of Publication
                  </th>
                  <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Date of Submission
                  </th>
                </tr>
              </thead>
              <tbody>
                {currentItems.map((item) => (
                  <tr key={item.id}>
                    <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                      <button
                        onClick={() => navigate(`/plantilla/${item.id}`)}
                        className="bg-white border border-gray-300 px-4 py-2 rounded-md hover:bg-amber-300"
                      >
                        View
                      </button>
                    </td>
                    <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                      <p className="text-gray-900 whitespace-no-wrap">
                        {item.jobTitle}
                      </p>
                    </td>
                    <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                      <p className="text-gray-900 whitespace-no-wrap">
                        {item.plantillaItemNumber}
                      </p>
                    </td>
                    <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                      <p className="text-gray-900 whitespace-no-wrap">
                        {item.placeOfAssignment}
                      </p>
                    </td>
                    <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                      <p className="text-gray-900 whitespace-no-wrap">
                        {item.dateOfPublication}
                      </p>
                    </td>
                    <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                      <p className="text-gray-900 whitespace-no-wrap">
                        {item.dateOfSubmission}
                      </p>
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

export default Position;
