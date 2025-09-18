import React, { useState } from "react";
import { Link } from "react-router-dom";

const PersonalInformation = ({ setIsCurrentTab }) => {
  const [isCheckedSame, setIsCheckedSame] = useState(false);
  function setIsCurrentTabHandler() { 
    setIsCurrentTab(2)
  }
  return (
    <div className="min-h-[400px] w-full flex flex-col justify-start items-start gap-4">
      <div className="w-full flex flex-col xl:flex-row items-start justify-evenly gap-4">
        <div className="w-full xl:w-[70%] bg-gray-100 min-h-[300px] p-2 rounded-sm border border-gray-300 flex items-center">
          <div className="flex flex-col w-full items-center overflow-x-auto">
            {/* 1st Row */}
            <div className="flex flex-col xl:flex-row items-end gap-2 w-full h-full mb-2 p-1">
              <div className="w-full xl:w-[30%] flex flex-col items-start">
                <label
                  htmlFor="last_name"
                  className="text-gray-700 font-medium text-sm"
                >
                  *Last Name:
                </label>
                <input
                  type="text"
                  id="last_name"
                  className="border border-gray-300 rounded-md px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500 text-md bg-white uppercase w-full"
                />
              </div>
              <div className="w-full xl:w-[30%] flex flex-col items-start">
                <label
                  htmlFor="first_name"
                  className="text-gray-700 font-medium text-sm"
                >
                  *First Name:
                </label>
                <input
                  type="text"
                  id="first_name"
                  className="border border-gray-300 rounded-md px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500 text-md bg-white uppercase w-full"
                />
              </div>
              <div className="w-full xl:w-[30%] flex flex-col items-start">
                <label
                  htmlFor="middle_name"
                  className="text-gray-700 font-medium text-sm"
                >
                  *Middle Name:
                </label>
                <input
                  type="text"
                  id="middle_name"
                  className="border border-gray-300 rounded-md px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500 text-md bg-white uppercase w-full"
                />
              </div>
              <div className="w-full xl:w-[10%] flex flex-col items-start">
                <label
                  htmlFor="suffix"
                  className="text-gray-700 font-medium text-sm"
                >
                  Extension:
                </label>
                <input
                  type="text"
                  id="suffix"
                  className="border border-gray-300 rounded-md px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500 text-md bg-white uppercase w-full"
                  placeholder="E.g: JR."
                />
              </div>
            </div>
            {/* 2nd row */}
            <div className="flex flex-col xl:flex-row items-end gap-2 w-full h-full mb-2 p-1">
              <div className="w-full xl:w-[20%] flex flex-col items-start">
                <label
                  htmlFor="citizenship"
                  className="text-gray-700 font-medium text-sm"
                >
                  *Citizenship:
                </label>
                <input
                  type="text"
                  id="citizenship"
                  className="border border-gray-300 rounded-md px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500 text-md bg-white uppercase w-full"
                />
              </div>
              <div className="w-full xl:w-[20%] flex flex-col items-start">
                <label
                  htmlFor="civil_status"
                  className="text-gray-700 font-medium text-sm"
                >
                  *Civil Status:
                </label>
                <input
                  type="text"
                  id="civil_status"
                  className="border border-gray-300 rounded-md px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500 text-md bg-white uppercase w-full"
                />
              </div>
              <div className="w-full xl:w-[20%] flex flex-col items-start">
                <label
                  htmlFor="birth_date"
                  className="text-gray-700 font-medium text-sm"
                >
                  *Date of Birth:
                </label>
                <input
                  type="date"
                  id="birth_date"
                  className="border border-gray-300 rounded-md px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500 text-md bg-white uppercase w-full"
                />
              </div>
              <div className="w-full xl:w-[20%] flex flex-col items-start">
                <label
                  htmlFor="age"
                  className="text-gray-700 font-medium text-sm"
                >
                  Age:
                </label>
                <input
                  type="number"
                  id="age"
                  className="border border-gray-300 rounded-md px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500 text-md bg-white uppercase w-full"
                />
              </div>
              <div className="w-full xl:w-[20%] flex flex-col items-start">
                <label
                  htmlFor="height"
                  className="text-gray-700 font-medium text-sm"
                >
                  *Height (m):
                </label>
                <input
                  type="number"
                  id="height"
                  className="border border-gray-300 rounded-md px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500 text-md bg-white uppercase w-full"
                />
              </div>
            </div>
            {/* 3rd Row */}
            <div className="flex flex-col xl:flex-row items-end gap-2 w-full h-full mb-2 p-1">
              <div className="w-full xl:w-[20%] flex flex-col items-start">
                <label
                  htmlFor="citizenship"
                  className="text-gray-700 font-medium text-xs"
                >
                  If holder of dual citizenship, please indicate the details.
                </label>
                <input
                  type="text"
                  id="citizenship"
                  className="border border-gray-300 rounded-md px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500 text-md bg-white uppercase w-full"
                />
              </div>
              <div className="w-full xl:w-[20%] flex flex-col items-start">
                <label
                  htmlFor="sex"
                  className="text-gray-700 font-medium text-sm"
                >
                  *Sex:
                </label>
                <input
                  type="text"
                  id="sex"
                  className="border border-gray-300 rounded-md px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500 text-md bg-white uppercase w-full"
                />
              </div>
              <div className="w-full xl:w-[20%] flex flex-col items-start">
                <label
                  htmlFor="birth_place"
                  className="text-gray-700 font-medium text-sm"
                >
                  *Place of Birth:
                </label>
                <input
                  type="text"
                  id="birth_place"
                  className="border border-gray-300 rounded-md px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500 text-md bg-white uppercase w-full"
                />
              </div>
              <div className="w-full xl:w-[20%] flex flex-col items-start">
                <label
                  htmlFor="blood_type"
                  className="text-gray-700 font-medium text-sm"
                >
                  *Blood Type:
                </label>
                <input
                  type="number"
                  id="blood_type"
                  className="border border-gray-300 rounded-md px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500 text-md bg-white uppercase w-full"
                />
              </div>
              <div className="w-full xl:w-[20%] flex flex-col items-start">
                <label
                  htmlFor="weight"
                  className="text-gray-700 font-medium text-sm"
                >
                  *Weight (kg):
                </label>
                <input
                  type="number"
                  id="weight"
                  className="border border-gray-300 rounded-md px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500 text-md bg-white uppercase w-full"
                />
              </div>
            </div>
          </div>
        </div>
        <div className="w-full xl:w-[30%] bg-gray-100 min-h-[300px] p-2 rounded-sm border border-gray-300 flex items-center">
          <div className="flex flex-col w-full items-center overflow-x-auto">
            {/* First row */}
            <div className="flex flex-col xl:flex-row items-end gap-2 w-full h-full mb-2 p-1">
              <div className="w-full xl:w-[50%] flex flex-col items-start">
                <label
                  htmlFor="gsis_id"
                  className="text-gray-700 font-medium text-sm"
                >
                  GSIS ID No.:
                </label>
                <input
                  type="text"
                  id="gsis_id"
                  className="border border-gray-300 rounded-md px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500 text-md bg-white uppercase w-full"
                />
              </div>
              <div className="w-full xl:w-[50%] flex flex-col items-start">
                <label
                  htmlFor="philhealth_id"
                  className="text-gray-700 font-medium text-sm"
                >
                  Philhealth No.:
                </label>
                <input
                  type="text"
                  id="philhealth_id"
                  className="border border-gray-300 rounded-md px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500 text-md bg-white uppercase w-full"
                />
              </div>
            </div>
            {/* Second row */}
            <div className="flex flex-col xl:flex-row items-end gap-2 w-full h-full mb-2 p-1">
              <div className="w-full xl:w-[50%] flex flex-col items-start">
                <label
                  htmlFor="pagibig_id"
                  className="text-gray-700 font-medium text-sm"
                >
                  Pag-ibig ID No.:
                </label>
                <input
                  type="text"
                  id="pagibig_id"
                  className="border border-gray-300 rounded-md px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500 text-md bg-white uppercase w-full"
                />
              </div>
              <div className="w-full xl:w-[50%] flex flex-col items-start">
                <label
                  htmlFor="tin_id"
                  className="text-gray-700 font-medium text-sm"
                >
                  TIN No.:
                </label>
                <input
                  type="text"
                  id="tin_id"
                  className="border border-gray-300 rounded-md px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500 text-md bg-white uppercase w-full"
                />
              </div>
            </div>
            {/* Third row */}
            <div className="flex flex-col xl:flex-row items-end gap-2 w-full h-full mb-2 p-1">
              <div className="w-full xl:w-[50%] flex flex-col items-start">
                <label
                  htmlFor="agency_employee_id"
                  className="text-gray-700 font-medium text-sm"
                >
                  Agency Employee No.:
                </label>
                <input
                  type="text"
                  id="agency_employee_id"
                  className="border border-gray-300 rounded-md px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500 text-md bg-white uppercase w-full"
                />
              </div>
              <div className="w-full xl:w-[50%] flex flex-col items-start">
                <label
                  htmlFor="sss_id"
                  className="text-gray-700 font-medium text-sm"
                >
                  SSS No.:
                </label>
                <input
                  type="text"
                  id="sss_id"
                  className="border border-gray-300 rounded-md px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500 text-md bg-white uppercase w-full"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="w-full flex flex-col xl:flex-row items-start justify-evenly gap-4">
        <div className="w-full xl:w-[70%] bg-gray-100 min-h-[350px] p-2 rounded-sm border border-gray-300 flex items-center">
          <div className="flex flex-col w-full items-center overflow-x-auto">
            {/* 1st Row */}
            <div className="flex justify-start w-full mb-2">
              <p className="text-gray-700 font-medium text-sm">
                *Residential Address
              </p>
            </div>
            <div className="flex flex-col xl:flex-row items-end gap-2 w-full h-full mb-2 xl:mb-6 p-1">
              <div className="w-full xl:w-[15%] flex flex-col items-start">
                <label
                  htmlFor="res_house_block_lot_no"
                  className="text-gray-700 font-normal text-xs"
                >
                  <i>House/Block/Lot No.</i>
                </label>
                <input
                  type="text"
                  id="res_house_block_lot_no"
                  className="border border-gray-300 rounded-md px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500 text-md bg-white uppercase w-full"
                />
              </div>
              <div className="w-full xl:w-[15%] flex flex-col items-start">
                <label
                  htmlFor="res_street"
                  className="text-gray-700 font-normal text-xs"
                >
                  <i>Street</i>
                </label>
                <input
                  type="text"
                  id="res_street"
                  className="border border-gray-300 rounded-md px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500 text-md bg-white uppercase w-full"
                />
              </div>
              <div className="w-full xl:w-[15%] flex flex-col items-start">
                <label
                  htmlFor="res_subdivision"
                  className="text-gray-700 font-normal text-xs"
                >
                  <i>Subdivision/Village</i>
                </label>
                <input
                  type="text"
                  id="res_subdivision"
                  className="border border-gray-300 rounded-md px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500 text-md bg-white uppercase w-full"
                />
              </div>
              <div className="w-full xl:w-[15%] flex flex-col items-start">
                <label
                  htmlFor="res_barangay"
                  className="text-gray-700 font-normal text-xs"
                >
                  <i>Barangay</i>
                </label>
                <input
                  type="text"
                  id="res_barangay"
                  className="border border-gray-300 rounded-md px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500 text-md bg-white uppercase w-full"
                />
              </div>
              <div className="w-full xl:w-[15%] flex flex-col items-start">
                <label
                  htmlFor="res_city"
                  className="text-gray-700 font-normal text-xs"
                >
                  <i>City/Municipality</i>
                </label>
                <input
                  type="text"
                  id="res_city"
                  className="border border-gray-300 rounded-md px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500 text-md bg-white uppercase w-full"
                />
              </div>
              <div className="w-full xl:w-[15%] flex flex-col items-start">
                <label
                  htmlFor="res_province"
                  className="text-gray-700 font-normal text-xs"
                >
                  <i>Province</i>
                </label>
                <input
                  type="text"
                  id="res_province"
                  className="border border-gray-300 rounded-md px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500 text-md bg-white uppercase w-full"
                />
              </div>
              <div className="w-full xl:w-[10%] flex flex-col items-start">
                <label
                  htmlFor="res_zip_code"
                  className="text-gray-700 font-normal text-xs"
                >
                  <i>ZIP Code</i>
                </label>
                <input
                  type="text"
                  id="res_zip_code"
                  className="border border-gray-300 rounded-md px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500 text-md bg-white uppercase w-full"
                />
              </div>
            </div>
            {/* 2nd Row */}
            <div className="flex flex-col justify-start w-full mb-2">
              <p className="text-gray-700 font-medium text-sm">
                *Permanent Address
              </p>
              <div className="inline-flex items-center space-x-3 py-1">
                <label className="flex items-center cursor-pointer relative">
                  <input
                    type="checkbox"
                    checked={isCheckedSame}
                    onChange={() => setIsCheckedSame(!isCheckedSame)}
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
                <p className="text-xs text-justify font-normal">
                  <i>Same as Residential Address</i>
                </p>
              </div>
            </div>

            <div className="flex flex-col xl:flex-row items-end gap-2 w-full h-full mb-2 p-1">
              <div className="w-full xl:w-[15%] flex flex-col items-start">
                <label
                  htmlFor="perm_house_block_lot_no"
                  className="text-gray-700 font-normal text-xs"
                >
                  <i>House/Block/Lot No.</i>
                </label>
                <input
                  type="text"
                  id="perm_house_block_lot_no"
                  className="border border-gray-300 rounded-md px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500 text-md bg-white uppercase w-full"
                />
              </div>
              <div className="w-full xl:w-[15%] flex flex-col items-start">
                <label
                  htmlFor="perm_street"
                  className="text-gray-700 font-normal text-xs"
                >
                  <i>Street</i>
                </label>
                <input
                  type="text"
                  id="perm_street"
                  className="border border-gray-300 rounded-md px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500 text-md bg-white uppercase w-full"
                />
              </div>
              <div className="w-full xl:w-[15%] flex flex-col items-start">
                <label
                  htmlFor="perm_subdivision"
                  className="text-gray-700 font-normal text-xs"
                >
                  <i>Subdivision/Village</i>
                </label>
                <input
                  type="text"
                  id="perm_subdivision"
                  className="border border-gray-300 rounded-md px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500 text-md bg-white uppercase w-full"
                />
              </div>
              <div className="w-full xl:w-[15%] flex flex-col items-start">
                <label
                  htmlFor="perm_barangay"
                  className="text-gray-700 font-normal text-xs"
                >
                  <i>Barangay</i>
                </label>
                <input
                  type="text"
                  id="perm_barangay"
                  className="border border-gray-300 rounded-md px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500 text-md bg-white uppercase w-full"
                />
              </div>
              <div className="w-full xl:w-[15%] flex flex-col items-start">
                <label
                  htmlFor="perm_city"
                  className="text-gray-700 font-normal text-xs"
                >
                  <i>City/Municipality</i>
                </label>
                <input
                  type="text"
                  id="perm_city"
                  className="border border-gray-300 rounded-md px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500 text-md bg-white uppercase w-full"
                />
              </div>
              <div className="w-full xl:w-[15%] flex flex-col items-start">
                <label
                  htmlFor="perm_province"
                  className="text-gray-700 font-normal text-xs"
                >
                  <i>Province</i>
                </label>
                <input
                  type="text"
                  id="perm_province"
                  className="border border-gray-300 rounded-md px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500 text-md bg-white uppercase w-full"
                />
              </div>
              <div className="w-full xl:w-[10%] flex flex-col items-start">
                <label
                  htmlFor="perm_zip_code"
                  className="text-gray-700 font-normal text-xs"
                >
                  <i>ZIP Code</i>
                </label>
                <input
                  type="text"
                  id="perm_zip_code"
                  className="border border-gray-300 rounded-md px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500 text-md bg-white uppercase w-full"
                />
              </div>
            </div>
          </div>
        </div>
        <div className="w-full xl:w-[30%] bg-gray-100 min-h-[350px] p-2 rounded-sm border border-gray-300 flex items-center">
          <div className="flex flex-col w-full items-center overflow-x-auto">
            {/* First row */}
            <div className="flex flex-col xl:flex-row items-end gap-2 w-full h-full mb-2 p-1">
              <div className="w-full xl:w-[100%] flex flex-col items-start">
                <label
                  htmlFor="mobile_number"
                  className="text-gray-700 font-medium text-sm"
                >
                  *Mobile Number:
                </label>
                <input
                  type="text"
                  id="mobile_number"
                  className="border border-gray-300 rounded-md px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500 text-md bg-white uppercase w-full"
                />
              </div>
            </div>
            {/* Second row */}
            <div className="flex flex-col xl:flex-row items-end gap-2 w-full h-full mb-2 p-1">
              <div className="w-full xl:w-[100%] flex flex-col items-start">
                <label
                  htmlFor="telephone_number"
                  className="text-gray-700 font-medium text-sm"
                >
                  *Telephone Number:
                </label>
                <input
                  type="text"
                  id="telephone_number"
                  className="border border-gray-300 rounded-md px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500 text-md bg-white uppercase w-full"
                />
              </div>
            </div>
            {/* Third row */}
            <div className="flex flex-col xl:flex-row items-end gap-2 w-full h-full mb-2 p-1">
              <div className="w-full xl:w-[100%] flex flex-col items-start">
                <label
                  htmlFor="email_address"
                  className="text-gray-700 font-medium text-sm"
                >
                  *E-mail Address:
                </label>
                <input
                  type="email"
                  id="email_address"
                  className="border border-gray-300 rounded-md px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500 text-md bg-white uppercase w-full"
                />
              </div>
            </div>
            {/* Fourth row */}
            <div className="flex flex-col xl:flex-row items-end gap-2 w-full h-full mb-2 p-1">
              <div className="w-full xl:w-[100%] flex flex-col items-start">
                <label
                  htmlFor="alt_email_address"
                  className="text-gray-700 font-medium text-sm"
                >
                  *Alternative E-mail Address:
                </label>
                <input
                  type="email"
                  id="alt_email_address"
                  className="border border-gray-300 rounded-md px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500 text-md bg-white uppercase w-full"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="flex flex-col xl:flex-row justify-center xl:justify-between items-center w-full gap-4">
        <Link to="/position/Plantilla">
          <button className="border border-gray-300 px-4 py-1 rounded-md bg-red-400 hover:bg-red-500 w-[180px]">
            Back
          </button>
        </Link>
        <button
          onClick={setIsCurrentTabHandler}
          className="border border-gray-300 px-4 py-1 rounded-md bg-green-400 hover:bg-green-500 w-[180px]"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default PersonalInformation;
