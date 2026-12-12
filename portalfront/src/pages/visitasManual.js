import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useUserType } from "../components/userType";

const VisitasManual = () => {
  const [formData, setFormData] = useState({
    names: "",
    lastNames: "",
    rut: "",
    apartment: "",
    birthday: "",
    janitorNames: "",
    janitorLastNames: "",
  });
  const userType = useUserType();
  const { t } = useTranslation("visits");
  const navigate = useNavigate();

  const handleSumbit = async (event) => {
    event.preventDefault();
    try {
      const endpoint =
        userType === "admin"
          ? "/visitsManualAdmin/register_manual"
          : "/visitsManualJanitor/register_manual";
      const response = await fetch(`http://localhost:4000${endpoint}`, {
        method: "POST",
        body: JSON.stringify(formData),
        headers: {
          "Content-Type": "application/json",
          token: localStorage.getItem("token"),
        },
      });
      const data = await response.json();
      if (data) {
        navigate("/confirmationPage", {
          state: { messageKey: "visitScan.isFrequent" },
        });
      } else if (!data) {
        navigate("/confirmationPage", {
          state: { messageKey: "visitScan.notFrequent" },
        });
      }
    } catch (error) {
      console.error("error handleSumbit", error);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center pt-3">
      <form class="w-full max-w-lg" onSubmit={handleSumbit}>
        <h1 className="text-xl text-center font-bold mb-4">
          {t("visitsManual.title")}
        </h1>
        <p className="text-lg text-center font-semibold text-gray-800 mb-4">
          {t("visitsManual.description")}
        </p>
        <div class="flex flex-wrap -mx-3 mb-6">
          <div class="w-full md:w-1/2 px-3 mb-6 md:mb-0">
            <label
              class="block uppercase tracking-wide text-gray-700 text-xs font-bold mb-2"
              for="grid-first-name"
            >
              {t("visitsManual.names")}
            </label>
            <input
              class="appearance-none block w-full bg-gray-200 text-gray-700 border border-red-500 rounded py-3 px-4 mb-3 leading-tight focus:outline-none focus:bg-white"
              id="grid-first-name"
              type="text"
              placeholder="NICOLÁS IGNACIO"
              value={formData.names}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  names: e.target.value.toUpperCase(),
                })
              }
              required
            />
          </div>
          <div class="w-full md:w-1/2 px-3">
            <label
              class="block uppercase tracking-wide text-gray-700 text-xs font-bold mb-2"
              for="grid-last-name"
            >
              {t("visitsManual.lastnames")}
            </label>
            <input
              class="appearance-none block w-full bg-gray-200 text-gray-700 border border-gray-200 rounded py-3 px-4 leading-tight focus:outline-none focus:bg-white focus:border-gray-500"
              id="grid-last-name"
              type="text"
              placeholder="CENZANO SILVA"
              value={formData.lastNames}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  lastNames: e.target.value.toUpperCase(),
                })
              }
              required
            />
          </div>
        </div>
        <div class="flex flex-wrap -mx-3 mb-6">
          <div class="w-full px-3">
            <label
              class="block uppercase tracking-wide text-gray-700 text-xs font-bold mb-2"
              for="grid-rut"
            >
              RUT
            </label>
            <input
              class="appearance-none block w-full bg-gray-200 text-gray-700 border border-gray-200 rounded py-3 px-4 mb-3 leading-tight focus:outline-none focus:bg-white focus:border-gray-500"
              id="grid-rut"
              type="text"
              placeholder="12.345.678-9"
              value={formData.rut}
              onChange={(e) =>
                setFormData({ ...formData, rut: e.target.value })
              }
              required
            />
            <p class="text-gray-600 text-xs italic">
              {t("visitsManual.rutInfo")}
            </p>
          </div>
        </div>
        <div class="flex flex-wrap -mx-3 mb-3">
          <div class="w-full md:w-1/2 px-3 mb-6 md:mb-0">
            <label
              class="block uppercase tracking-wide text-gray-700 text-xs font-bold mb-2"
              for="grid-apartment"
            >
              {t("visitsManual.apartment")}
            </label>
            <input
              class="appearance-none block w-full bg-gray-200 text-gray-700 border border-gray-200 rounded py-3 px-4 leading-tight focus:outline-none focus:bg-white focus:border-gray-500"
              id="grid-apartment"
              type="text"
              placeholder="123"
              value={formData.apartment}
              onChange={(e) =>
                setFormData({ ...formData, apartment: e.target.value })
              }
              required
            />
          </div>

          <div class="w-full md:w-1/2 px-3 mb-6 md:mb-0">
            <label
              class="block uppercase tracking-wide text-gray-700 text-xs font-bold mb-2"
              for="grid-zip"
            >
              {t("visitsManual.birthdate")}
            </label>
            <input
              class="appearance-none block w-full bg-gray-200 text-gray-700 border border-gray-200 rounded py-3 px-4 leading-tight focus:outline-none focus:bg-white focus:border-gray-500"
              id="grid-zip"
              type="date"
              value={formData.birthday}
              onChange={(e) =>
                setFormData({ ...formData, birthday: e.target.value })
              }
              required
            />
          </div>
          {userType === "admin" && (
            <>
              <div class="w-full md:w-1/2 px-3 mb-6 md:mb-0">
                <label
                  htmlFor="janitorNames"
                  className="block uppercase tracking-wide text-gray-700 text-xs font-bold mb-2 mt-3  "
                >
                  {t("visitScan.janitorName")}
                </label>
                <input
                  id="janitorNames"
                  type="text"
                  value={formData.janitorNames}
                  onChange={(e) =>
                    setFormData({ ...formData, janitorNames: e.target.value })
                  }
                  className="appearance-none block w-full bg-gray-200 text-gray-700 border border-gray-200 rounded py-3 px-4 leading-tight focus:outline-none focus:bg-white focus:border-gray-500"
                  placeholder="ROBIN FRANCISCO"
                  required
                />
              </div>
              <div className="w-full md:w-1/2 px-3 mb-6 md:mb-0">
                <label
                  htmlFor="janitorLastNames"
                  className="block uppercase tracking-wide text-gray-700 text-xs font-bold mb-2 mt-3"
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
                      janitorLastNames: e.target.value,
                    })
                  }
                  className="appearance-none block w-full bg-gray-200 text-gray-700 border border-gray-200 rounded py-3 px-4 leading-tight focus:outline-none focus:bg-white focus:border-gray-500"
                  placeholder="JÁUREGUI BARIAS"
                  required
                />
              </div>
            </>
          )}
        </div>
        <div class="flex flex-wrap justify-center -mx-3 mb-6 mt-8">
          <div class="px-3 mb-6 md:mb-0">
            <button
              class="hover:bg-black bg-gray-800 text-white font-bold py-3 px-4 rounded"
              type="submit"
            >
              {t("visitsManual.registerButton")}
            </button>
          </div>
          <div class="px-3">
            <Link
              to="/menu"
              className="hover:bg-black bg-gray-800 text-white font-bold py-3 px-4 rounded"
              type="button"
            >
              {t("visitsManual.menuButton")}
            </Link>
          </div>
        </div>
      </form>
    </div>
  );
};

export default VisitasManual;
