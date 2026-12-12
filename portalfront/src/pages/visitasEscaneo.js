import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useUserType } from "../components/userType";
import { useTranslation } from "react-i18next";

const VisitasEscaneo = () => {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    department: "",
    janitorNames: "",
    jantiroLastNames: "",
  });
  const [showAdditionalForm, setShowAdditionalForm] = useState(false);
  const [alertMessage, setAlertMessage] = useState("");
  const userType = useUserType();
  const { t } = useTranslation("visits");
  const navigate = useNavigate();

  const handleFileChange = async (event) => {
    setLoading(true);
    const selectedFile = event.target.files[0];
    const formData = new FormData();
    formData.append("image", selectedFile);

    try {
      const endpoint =
        userType === "admin"
          ? "/visitsScanAdmin/upload-image"
          : "/visitsScanJanitor/upload-image";
      const response = await fetch(`http://localhost:4000${endpoint}`, {
        method: "POST",
        body: formData,
        headers: {
          token: localStorage.getItem("token"),
        },
      });
      const data = await response.json();
      setLoading(false);
      if (data) {
        navigate("/confirmationPage", {
          state: { messageKey: "visitScan.isFrequent" },
        });
      } else if (!data) {
        setShowAdditionalForm(true);
        setAlertMessage("");
      } else {
        setAlertMessage("No se requiere acción adicional");
      }
    } catch (error) {
      console.error("Error processing image:", error);
      setLoading(false);
      setAlertMessage("Error al procesar la imagen");
    }
  };

  const handleSubmitAdditionalInfo = async (event) => {
    event.preventDefault();
    setLoading(true);
    try {
      const endpoint =
        userType === "admin"
          ? "/visitsScanAdmin/submit-data"
          : "/visitsScanJanitor/submit-data";
      const response = await fetch(`http://localhost:4000${endpoint}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          token: localStorage.getItem("token"),
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();
      setLoading(false);
      navigate("/confirmationPage", {
        state: { messageKey: "visitScan.notFrequent" },
      });
    } catch (error) {
      console.error("Error submitting additional data:", error);
      setLoading(false);
    }
  };

  return (
    <div className="flex items-start justify-center pt-16 pb-16 sm:pb-8 sm:pt-8">
      <div className="w-full md:max-w-[calc(2/3*100vw)] p-6 bg-white rounded-lg flex flex-col items-center">
        <h1 className="text-xl font-bold mb-4">{t("visitScan.title")}</h1>
        <p className="text-lg text-center font-semibold text-gray-800 mb-4">
          {t("visitScan.instructions")}
        </p>
        {loading ? (
          <div role="status" className="flex items-center justify-center">
            <svg
              aria-hidden="true"
              className="w-8 h-8 text-gray-200 animate-spin dark:text-gray-600 fill-blue-600"
              viewBox="0 0 100 101"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z"
                fill="currentColor"
              />
              <path
                d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z"
                fill="currentFill"
              />
            </svg>
          </div>
        ) : (
          <>
            {alertMessage && <p>{alertMessage}</p>}
            {!showAdditionalForm && (
              <div className="relative w-64 h-64 bg-gray-200 rounded-lg overflow-hidden">
                <label
                  htmlFor="file-upload"
                  className="absolute inset-0 flex items-center justify-center w-full h-full cursor-pointer"
                >
                  <input
                    id="file-upload"
                    type="file"
                    className="absolute inset-0 opacity-0 w-full h-full cursor-pointer"
                    accept="image/*"
                    onChange={handleFileChange}
                    required
                  />
                  <span className="text-zinc-400 text-lg font-semibold">
                    {t("visitScan.image")}
                  </span>
                </label>
              </div>
            )}
            {showAdditionalForm && (
              <form
                onSubmit={handleSubmitAdditionalInfo}
                className="w-full max-w-lg mx-auto"
              >
                <div className="bg-white shadow-md rounded px-8 pt-6 pb-8 mb-4">
                  <div className="mb-4">
                    <label
                      htmlFor="department"
                      className="block text-gray-700 text-sm font-bold mb-2"
                    >
                      {t("visitScan.apartment")}
                    </label>
                    <input
                      id="department"
                      type="number"
                      value={formData.department}
                      onChange={(e) =>
                        setFormData({ ...formData, department: e.target.value })
                      }
                      className="appearance-none block w-full bg-gray-200 text-gray-700 border border-gray-200 rounded py-3 px-4 leading-tight focus:outline-none focus:bg-white focus:border-gray-500"
                      placeholder="123"
                      required
                    />
                  </div>
                  {userType === "admin" && (
                    <>
                      <div className="mb-4">
                        <label
                          htmlFor="janitorNames"
                          className="block text-gray-700 text-sm font-bold mb-2"
                        >
                          {t("visitScan.janitorName")}
                        </label>
                        <input
                          id="janitorNames"
                          type="text"
                          value={formData.janitorNames}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              janitorNames: e.target.value.toUpperCase(),
                            })
                          }
                          className="appearance-none block w-full bg-gray-200 text-gray-700 border border-gray-200 rounded py-3 px-4 leading-tight focus:outline-none focus:bg-white focus:border-gray-500"
                          placeholder="NICOLÁS IGNACIO"
                          required
                        />
                      </div>
                      <div className="mb-6">
                        <label
                          htmlFor="janitorLastNames"
                          className="block text-gray-700 text-sm font-bold mb-2"
                        >
                          {t("visitScan.janitorLastname")}
                        </label>
                        <input
                          id="janitorLastNames"
                          type="text"
                          value={formData.janitorLastNames}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              janitorLastNames: e.target.value.toUpperCase(),
                            })
                          }
                          className="appearance-none block w-full bg-gray-200 text-gray-700 border border-gray-200 rounded py-3 px-4 leading-tight focus:outline-none focus:bg-white focus:border-gray-500"
                          placeholder="CENZANO SILVA"
                          required
                        />
                      </div>
                    </>
                  )}
                  <div className="flex justify-center">
                    <button
                      type="submit"
                      className="hover:bg-black bg-gray-800 w-full text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
                    >
                      {t("visitScan.registerButton")}
                    </button>
                  </div>
                </div>
              </form>
            )}
          </>
        )}
        <div className="my-4"></div>
        <Link
          to="/menu"
          className=" px-4 py-2 hover:bg-black bg-gray-800 text-white rounded transition duration-300 ease-in-out"
        >
          {t("visitScan.menuButton")}
        </Link>
      </div>
    </div>
  );
};

export default VisitasEscaneo;