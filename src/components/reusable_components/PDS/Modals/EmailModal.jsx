import { toast } from "react-toastify";
const EmailModal = ({ isOpenSubmitModal, setIsOpenSubmitModal }) => {
  function ModalClickHandler() {
    setIsOpenSubmitModal("submit_email_status_closed");
    }
    function EmailSubmitHandler() { 
        setIsOpenSubmitModal("submit_email_status_closed");
        notify();
    }
    function notify() { 
        toast.success("Email has been sent successfully!", {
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
      className={`bg-gray-600/50  overflow-y-auto overflow-x-hidden fixed top-0 right-0 left-0 bottom-0 z-100 justify-center items-center w-full md:inset-0 h-[calc(100%)] max-h-full ${
        isOpenSubmitModal == "submit_email_status_open" ? "" : "hidden"
      }`}
    >
      <div className="flex flex-row items-center justify-center w-full h-full transition-all duration-300 ease-in-out">
        <div className="relative p-4 w-full max-w-2xl max-h-full ">
          <div className="relative bg-white rounded-lg shadow-sm">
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
                APPLICATION SUBMITTED
              </h3>
              <p className="text-sm text-center">
                Please input your email to receive your applicant number.
              </p>
            </div>
            <div className="px-12">
              <label
                htmlFor="last_name"
                className="text-gray-700 font-medium text-sm"
              >
                Email Address:
              </label>
              <input
                type="text"
                id="last_name"
                className="border border-gray-300 rounded-md px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500 text-md bg-white uppercase w-full"
              />
            </div>

            <div className="flex items-center p-4 md:p-5 rounded-b justify-center">
              <button
                onClick={EmailSubmitHandler}
                type="button"
                className="py-2.5 px-5 ms-3 text-sm font-medium text-white focus:outline-none bg-blue-700 rounded-lg hover:bg-blue-800 hover:text-white focus:z-10 focus:ring-4 focus:ring-gray-100"
              >
                Submit Email
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmailModal;
