import { Link, useNavigate } from "react-router-dom";
import PrescribedQualification from "../components/reusable_components/Plantilla/PrescribedQualification";
import QualificationStandard from "../components/reusable_components/Plantilla/QualificationStandard";
import Requirement from "../components/reusable_components/Plantilla/Requirement";
import VacancyPosition from "../components/reusable_components/Plantilla/VacancyPosition";
import VacancyPublication from "../components/reusable_components/Plantilla/VacancyPublication";

const Plantilla = () => {
    const navigate = useNavigate();
  return (
    <div className="w-full bg-[url('./assets/bg.svg')] bg-no-repeat bg-cover min-h-screen flex flex-col items-start justify-center">
      <div className="container mx-auto bg-transparent rounded-lg p-4 mt-6 gap-4 flex flex-col xl:flex-row items-center justify-evenly h-full xl:h-[850px]">
        <div className="w-full xl:w-[30%] flex flex-col items-center justify-center h-full gap-y-4">
          <div className="h-full xl:h-[35%] bg-white w-full rounded-md shadow-md">
            <VacancyPublication />
          </div>
          <div className="h-full xl:h-[65%] bg-white w-full rounded-md shadow-md">
            <VacancyPosition />
          </div>
        </div>
        <div className="w-full xl:w-[40%]  flex flex-col items-center justify-center h-full">
          <div className="bg-white h-full w-full rounded-md shadow-md  overflow-y-auto">
            <Requirement />
          </div>
        </div>
        <div className="w-full xl:w-[30%] flex flex-col items-center justify-center h-full gap-y-4">
          <div className="h-full bg-white w-full rounded-md shadow-md">
            <QualificationStandard />
          </div>
          <div className="h-full bg-white w-full rounded-md shadow-md">
            <PrescribedQualification />
          </div>
        </div>
      </div>
      <div className="container mx-auto bg-transparent rounded-lg p-4 gap-4 flex flex-col xl:flex-row items-center justify-evenly h-full">
        <div className="w-full xl:w-[35%]  flex flex-col items-center justify-center h-full">
          <div className="bg-white h-full w-full rounded-md shadow-md p-2 flex flex-row items-center justify-center gap-4">
            <Link to="/position/Plantilla">
              <button className="border border-gray-300 px-4 py-1 rounded-md bg-amber-400 hover:bg-amber-300 w-[180px]">
                Back
              </button>
            </Link>
              <button
                onClick={() => navigate(`/application/2`)}
                className="border border-gray-300 px-4 py-1 rounded-md bg-green-300 hover:bg-green-400 w-[180px]"
              >
                Apply
              </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Plantilla;
