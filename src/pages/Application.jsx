import { useState } from "react";
import Stepper from "../components/ui/Stepper";
import PersonalInformation from "../components/reusable_components/PDS/PersonalInformation";
import EducationalBackground from "../components/reusable_components/PDS/EducationalBackground";
import WorkHistory from "../components/reusable_components/PDS/WorkHistory";
import LearningDevelopment from "../components/reusable_components/PDS/LearningDevelopment";
import Eligibility from "../components/reusable_components/PDS/Eligibility";
import FamilyData from "../components/reusable_components/PDS/FamilyData";
import Others from "../components/reusable_components/PDS/Others";
import OthersTwo from "../components/reusable_components/PDS/OthersTwo";

const Application = () => {
  const [isCheckedFirst, setIsCheckedFirst] = useState(true);
  const [isCheckedFourth, setIsCheckedFourth] = useState(true);
  const [isCheckedSecond, setIsCheckedSecond] = useState(true);
  const [isCheckedThird, setIsCheckedThird] = useState(true);
  const [isCurrentTab, setIsCurrentTab] = useState(1);
  return (
    <div className="w-full bg-[url('./assets/bg.svg')] bg-no-repeat bg-cover min-h-screen flex flex-col items-start justify-center">
      <div className="container mx-auto bg-white rounded-lg p-4 mt-6 gap-4 h-full xl:min-h-[850px] mb-6">
        <div className="bg-gray-300 p-4">
          <p className="text-justify px-6 xl:px-12 text-sm">
            <i>
              Welcome to the Department of Social Welfare and Development -
              Central Office! The DSWD encourages all interested and qualified
              applicants including Persons with Disability (PWD), and members of
              the indigenous communities, irrespective of sexual orientation and
              gender identities, to apply. Interested applicants must submit
              CLEAR AND COMPLETE COPIES of application documents during the
              prescribed period. Hence, all applicants are advised to prepare
              the required application documents before filling out this form,
              and review the correctness and completeness of all information
              before submission.
            </i>
          </p>
        </div>
        <div className="bg-gray-200 py-4 px-4 xl:px-16">
          <h3 className="font-semibold">Declaration</h3>

          <div className="inline-flex items-center space-x-3 py-1">
            <label className="flex items-center cursor-pointer relative">
              <input
                type="checkbox"
                checked={isCheckedFirst}
                onChange={() => setIsCheckedFirst(!isCheckedFirst)}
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
            <p className="text-sm text-justify">
              <i>
                All informations I have supplied in this application are to the
                best of my knowledge, true and correct.
              </i>
            </p>
          </div>
          <div className="inline-flex items-center space-x-3 py-1">
            <label className="flex items-center cursor-pointer relative">
              <input
                type="checkbox"
                checked={isCheckedSecond}
                onChange={() => setIsCheckedSecond(!isCheckedSecond)}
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
            <p className="text-sm text-justify">
              <i>
                I understand that this authorizes the management of the
                Department of Social Welfare and Development to conduct
                background investigation/checks and/or similar means to verify
                the content of my application.
              </i>
            </p>
          </div>
          <div className="inline-flex items-center space-x-3 py-1">
            <label className="flex items-center cursor-pointer relative">
              <input
                type="checkbox"
                checked={isCheckedThird}
                onChange={() => setIsCheckedThird(!isCheckedThird)}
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
            <p className="text-sm text-justify">
              <i>
                I understand further, that (a) any deliberately
                untrue/inaccurate information or false statement I made in my
                application; or (b) any relationship of mine, whether by
                consanguinity or affinity, which falls under the Rule of
                Nepotism found in the Merit Selection Plan of the commission
                shall be sufficient ground for the disqualification of my
                application, and can constitute as basis of dismissal if and
                when hired.
              </i>
            </p>
          </div>
          <div className="inline-flex items-center space-x-3 py-1">
            <label className="flex items-center cursor-pointer relative">
              <input
                type="checkbox"
                checked={isCheckedFourth}
                onChange={() => setIsCheckedFourth(!isCheckedFourth)}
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
            <p className="text-sm text-justify">
              <i>
                This online form is intended only for the submission of
                application of all interested applicants to vacant positions in
                the National Commission on Indigenous Peoples (NCIP). As
                required under the Data Privacy Act of 2012 (Republic Act No.
                10173), the agency assures the protection of the privacy of any
                and all information provided by the User and will not be used in
                any other purpose outside the scope of this form's intended use,
                to include, generation of reports that covers the summary of
                data or total demographic report as needed.
              </i>
            </p>
          </div>
        </div>
        <div className="flex items-center justify-center p-2 mt-2">
          <h4 className="text-sm font-semibold text-center">
            WARNING: Any misrepresentation made in the Personal Data Sheet and
            the Work Experience Sheet shall cause the filing of
            administrative/criminal case/s against the person concerned. <br />
            <span className="font-bold">DO NOT ABBREVIATE</span>
          </h4>
        </div>
        <Stepper isCurrentTab={isCurrentTab} />
        <div className="w-full flex flex-col justify-center items-center">
          {isCurrentTab == 2 ? (
            <EducationalBackground setIsCurrentTab={setIsCurrentTab} />
          ) : isCurrentTab == 3 ? (
            <WorkHistory setIsCurrentTab={setIsCurrentTab} />
          ) : isCurrentTab == 4 ? (
            <LearningDevelopment setIsCurrentTab={setIsCurrentTab} />
          ) : isCurrentTab == 5 ? (
            <Eligibility setIsCurrentTab={setIsCurrentTab} />
          ) : isCurrentTab == 6 ? (
            <FamilyData setIsCurrentTab={setIsCurrentTab} />
          ) : isCurrentTab == 7 ? (
            <Others setIsCurrentTab={setIsCurrentTab} />
          ) : isCurrentTab == 8 ? (
            <OthersTwo setIsCurrentTab={setIsCurrentTab} />
          ) : (
            <PersonalInformation setIsCurrentTab={setIsCurrentTab} />
          )}
        </div>
      </div>
    </div>
  );
};

export default Application;
