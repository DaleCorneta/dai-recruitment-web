import { toast } from "react-toastify";

const SubmitModal = ({ isOpenSubmitModal, setIsOpenSubmitModal }) => {
  function ModalClickHandler() {
    setIsOpenSubmitModal("submit_status_closed");
  }
  function SubmitApplicationHandler() {
      setIsOpenSubmitModal("submit_email_status_open");
      notify();
  }
  function notify() {
    toast.success("Application has been successfully submitted!", {
      position: "top-right",
      autoClose: 5000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "light",
    });
  }
  return (
    <div
      id="default-modal"
      aria-hidden="true"
      className={`bg-gray-600/50  overflow-y-auto overflow-x-hidden fixed top-0 right-0 left-0 bottom-0 z-100 justify-center items-center w-full md:inset-0 h-[calc(100%)] max-h-full  ${
        isOpenSubmitModal == "submit_status_open"
          ? ""
          : isOpenSubmitModal == "submit_email_status_open"
          ? "hidden"
          : "hidden"
      }`}
    >
      <div className="flex flex-row items-center justify-center w-full h-full transition-all duration-300 ease-in-out">
        <div className="relative p-4 w-full max-w-2xl max-h-full">
          <div className="relative bg-yellow-300 rounded-lg shadow-sm">
            <div className="flex items-center justify-between p-4 md:p-5 rounded-t">
              <button
                type="button"
                onClick={ModalClickHandler}
                className="text-gray-900 bg-transparent hover:bg-gray-600 hover:text-gray-100 border-2 border-gray-900 rounded-full text-sm w-8 h-8 ms-auto inline-flex justify-center items-center"
              >
                <svg
                  className="w-3 h-3"
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 14 14"
                >
                  <path
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="m1 1 6 6m0 0 6 6M7 7l6-6M7 7l-6 6"
                  />
                </svg>
                <span className="sr-only">Close modal</span>
              </button>
            </div>

            <div className="p-4 md:p-5 space-y-4">
              <h3 className="text-xl font-semibold text-gray-900 text-center">
                YOU HAVE COMPLETED THE FORM FOR THIS APPLICATION. Please note
                that only information provided in this recruitment system will
                be the basis of the DSWD for evaluation.
              </h3>
              <p>
                I declare under oath that I have personally accomplished this
                form, which is true, correct, and complete, pursuant to the
                provisions of pertinent laws, rules, and regulations of the
                Republic of the Philippines.
              </p>
              <p>
                Further, I allow DSWD to conduct verification and validation of
                the information and documents I submitted herein and I agree
                that any misrepresentation made in this document and its
                attachments may cause the filing of an administrative or
                criminal case(s) against me.
              </p>
              <p>
                Further, I give the DSWD permission to use all the information I
                submitted to evaluate my qualifications for the position I
                applied for. The information gathered will only be used on the
                intended purpose as provided in the Data Privacy agreement I
                have agreed to in Section 1 of this form.
              </p>
            </div>

            <div className="flex items-center p-4 md:p-5 rounded-b justify-between">
              <button
                type="button"
                className="text-white bg-red-700 hover:bg-red-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center"
              >
                Cancel Application
              </button>
              <button
                onClick={SubmitApplicationHandler}
                type="button"
                className="py-2.5 px-5 ms-3 text-sm font-medium text-white focus:outline-none bg-green-700 rounded-lg hover:bg-green-800 hover:text-white focus:z-10 focus:ring-4 focus:ring-gray-100"
              >
                Submit Application
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SubmitModal;
