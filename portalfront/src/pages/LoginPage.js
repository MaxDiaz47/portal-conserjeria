import React, { useState, useEffect, Fragment } from "react";
import axios from "axios";
import { Popover, Transition } from "@headlessui/react";
import { ChevronDownIcon } from "@heroicons/react/20/solid";
import { useTranslation } from "react-i18next";

const languageOptions = [
  {
    label: "English",
    code: "en",
    imageUrl:
      "https://upload.wikimedia.org/wikipedia/commons/a/a4/Flag_of_the_United_States.svg",
  },
  {
    label: "Español",
    code: "es",
    imageUrl:
      "https://upload.wikimedia.org/wikipedia/en/9/9a/Flag_of_Spain.svg",
  },
];

const LoginPage = ({ setIsAuthenticated, onUserChange, changeLanguage }) => {
  const [t, i18n] = useTranslation("login");
  const [showAlert, setShowAlert] = useState(false);
  const [userType, setUserType] = useState("admin");
  const [loginText, setLoginText] = useState("");
  const [inputs, setInputs] = useState({
    email: "",
    password: "",
  });
  const { email, password } = inputs;
  const [selectedLanguage, setSelectedLanguage] = useState(
    localStorage.getItem("i18nextLng") || "es"
  );

  useEffect(() => {
    i18n.changeLanguage(selectedLanguage);
  }, [selectedLanguage, i18n]);

  const handleLanguageChange = (option) => {
    setSelectedLanguage(option.code);
    changeLanguage(option.code);
    localStorage.setItem("i18nextLng", option.code);
  };

  useEffect(() => {
    onUserChange(userType);

    if (userType === "admin") {
      setLoginText(t("title.titleAdmin"));
    } else if (userType === "janitor") {
      setLoginText(t("title.titleJanitor"));
    }
  }, [userType, i18n.language]);

  const onChange = (e) => {
    setInputs({ ...inputs, [e.target.name]: e.target.value });
  };

  const onSubmitForm = async (e) => {
    e.preventDefault();
    const url =
      userType === "admin"
        ? "http://localhost:4000/authAdmin/login"
        : "http://localhost:4000/authJanitor/login";
    try {
      const body = { email, password };
      const response = await axios.post(url, body);

      localStorage.setItem("token", response.data.token);

      setIsAuthenticated(true);
    } catch (err) {
      console.error("Error:", err);
      setShowAlert(true);
    }
  };

  const handleAdminClick = () => {
    setUserType("admin");
    setLoginText("Inicia sesión como administrador");
    onUserChange("admin");
  };

  const handleJanitorClick = () => {
    setUserType("janitor");
    setLoginText("Inicia sesión como Conserje");
    onUserChange("janitor");
  };

  return (
    <div>
      <div className="flex justify-start ml-2 mt-8 sm:justify-end sm:mr-8 sm:mt-8">
        <Popover>
          {({ close }) => (
            <>
              <Popover.Button
                as="div"
                className="flex items-center cursor-pointer"
              >
                <img
                  src={
                    selectedLanguage === "es"
                      ? languageOptions[1].imageUrl
                      : languageOptions[0].imageUrl
                  }
                  alt="Flag"
                  className="h-6 w-10 mr-2"
                />
                <ChevronDownIcon className="h-5 w-5" aria-hidden="true" />
              </Popover.Button>
              <Transition
                as={Fragment}
                enter="transition ease-out duration-200"
                enterFrom="opacity-0 translate-y-1"
                enterTo="opacity-100 translate-y-0"
                leave="transition ease-in duration-150"
                leaveFrom="opacity-100 translate-y-0"
                leaveTo="opacity-0 translate-y-1"
              >
                <Popover.Panel className="absolute z-10 mt-2 w-40 bg-white rounded-md shadow-lg ring-1 ring-black ring-opacity-5">
                  {languageOptions.map((option) => (
                    <button
                      key={option.code}
                      className="flex items-center w-full px-4 py-2 text-left text-sm hover:bg-gray-100"
                      onClick={() => {
                        handleLanguageChange(option);
                        close();
                      }}
                    >
                      <img
                        src={option.imageUrl}
                        alt={option.label}
                        className="h-6 w-10 mr-2"
                      />
                      {option.label}
                    </button>
                  ))}
                </Popover.Panel>
              </Transition>
            </>
          )}
        </Popover>
      </div>
      <div className="mt-20 sm:mt-0">
        <div className="flex min-h-full flex-col justify-center px-6 py-12 my-auto lg:px-8 bg-#f0f4f3">
          {showAlert && (
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white p-6 rounded-lg shadow-lg">
              <p className="text-red-600 text-center mb-4">
                {t("loginAlert.wrongCredentials")}
              </p>
              <button
                onClick={() => setShowAlert(false)}
                className="block mx-auto px-4 py-2 bg-red-600 text-white rounded-md shadow-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-opacity-50"
              >
                {t("loginAlert.closeButton")}
              </button>
            </div>
          )}
          <div className="sm:mx-auto sm:w-full sm:max-w-sm">
            <img
              className="mx-auto h-28 w-auto"
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ3S43EwcXkhAU4-O8_RKAncoIDTBjq8NYgBw2jpFTR9w&s"
              alt="Your Company"
            />
            <h2 className="mt-10 text-center text-2xl font-bold leading-9 tracking-tight text-gray-900">
              {loginText}
            </h2>
          </div>

          <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
            <form onSubmit={onSubmitForm} className="space-y-6" action="#">
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium leading-6 text-gray-900"
                >
                  {t("form.email")}
                </label>
                <div className="mt-2">
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => onChange(e)}
                    required
                    className="block w-full rounded-md border-0 px-1.5 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="password"
                    className="block text-sm font-medium leading-6 text-gray-900"
                  >
                    {t("form.password")}
                  </label>
                </div>
                <div className="mt-2">
                  <input
                    id="password"
                    name="password"
                    type="password"
                    value={password}
                    onChange={(e) => onChange(e)}
                    autoComplete="current-password"
                    required
                    className="block w-full rounded-md border-0 px-1.5 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                  />
                </div>
              </div>

              <div>
                <button
                  type="submit"
                  className="submitButton flex w-full justify-center rounded-md bg-black px-3 py-1.5 text-sm font-semibold leading-6 text-white shadow-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
                >
                  {t("form.sign-button")}
                </button>
              </div>
            </form>
            <div className="mt-8 flex justify-between">
              <button
                onClick={() => handleAdminClick()}
                className={`bg-black text-white py-2 px-4 rounded ${
                  userType === "admin" ? "" : "opacity-50 cursor-not-allowed"
                }`}
                disabled={userType === "admin"}
              >
                {t("form.admin-button")}
              </button>
              <button
                onClick={() => handleJanitorClick()}
                className={`bg-black text-white py-2 px-4 rounded ${
                  userType === "janitor" ? "" : "opacity-50 cursor-not-allowed"
                }`}
                disabled={userType === "janitor"}
              >
                {t("form.janitor-button")}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
