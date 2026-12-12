import React, { useState, Fragment, useEffect } from "react";
import { Link } from "react-router-dom";
import { Dialog, Disclosure, Popover, Transition } from "@headlessui/react";
import {
  Bars3Icon,
  CameraIcon,
  PencilSquareIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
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
const Header = ({ setIsAuthenticated, changeLanguage }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { t, i18n } = useTranslation("header");
  const [selectedLanguage, setSelectedLanguage] = useState(
    localStorage.getItem("i18nextLng") || "es"
  );
  const visits = [
    {
      name: t("visits-dropdown.nameScan"),
      description: t("visits-dropdown.descriptionScan"),
      href: "/visitasEscaneo",
      icon: CameraIcon,
    },
    {
      name: t("visits-dropdown.nameManual"),
      description: t("visits-dropdown.descriptionManual"),
      href: "/visitasManual",
      icon: PencilSquareIcon,
    },
  ];

  useEffect(() => {
    i18n.changeLanguage(selectedLanguage);
  }, [selectedLanguage, i18n]);

  const handleLogout = (e) => {
    e.preventDefault();
    localStorage.removeItem("token");
    setIsAuthenticated(false);
  };

  const handleLanguageChange = (option) => {
    setSelectedLanguage(option.code);
    changeLanguage(option.code);
    localStorage.setItem("i18nextLng", option.code);
  };

  const handleClose = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="bg-#f0f4f3">
      <nav
        className="mx-auto flex max-w-7xl items-center justify-between p-6 lg:px-8"
        aria-label="Global"
      >
        <div className="flex lg:flex-1">
          <a href="/menu" className="-m-1.5 p-1.5">
            <span className="sr-only">Your Company</span>
            <img
              className="h-16 w-auto"
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ3S43EwcXkhAU4-O8_RKAncoIDTBjq8NYgBw2jpFTR9w&s"
              alt=""
            />
          </a>
        </div>
        <div className="flex lg:hidden">
          <button
            type="button"
            className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-gray-700"
            onClick={() => setMobileMenuOpen(true)}
          >
            <span className="sr-only">Open main menu</span>
            <Bars3Icon className="h-6 w-6" aria-hidden="true" />
          </button>
        </div>
        <Popover.Group className="hidden lg:flex lg:gap-x-12">
          <Popover className="relative">
            {({ close }) => (
              <>
                <Popover.Button className="flex items-center text-sm font-semibold leading-6 text-gray-900">
                  {t("header.visits")}
                  <ChevronDownIcon
                    className="ml-2 h-5 w-5 flex-none text-gray-400"
                    aria-hidden="true"
                  />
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
                  <Popover.Panel className="absolute z-10 mt-2 w-screen max-w-md overflow-hidden rounded-lg bg-white shadow-lg ring-1 ring-gray-900/5">
                    <div className="p-4">
                      {visits.map((item) => (
                        <Link
                          to={item.href}
                          key={item.name}
                          className="group flex items-center gap-x-6 rounded-lg p-4 text-sm leading-6 hover:bg-gray-50"
                          onClick={() => close()}
                        >
                          <div className="flex h-11 w-11 flex-none items-center justify-center rounded-lg bg-gray-50 group-hover:bg-white">
                            <item.icon
                              className="h-6 w-6 text-gray-600 group-hover:text-indigo-600"
                              aria-hidden="true"
                            />
                          </div>
                          <div className="flex-auto">
                            <span className="block font-semibold text-gray-900">
                              {item.name}
                            </span>
                            <p className="mt-1 text-gray-600">
                              {item.description}
                            </p>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </Popover.Panel>
                </Transition>
              </>
            )}
          </Popover>

          <a href="#" className="text-sm font-semibold leading-6 text-gray-900">
            {t("header.vehicles")}
          </a>
          <a href="#" className="text-sm font-semibold leading-6 text-gray-900">
            {t("header.delivery")}
          </a>
          <a href="#" className="text-sm font-semibold leading-6 text-gray-900">
            {t("header.messaging")}
          </a>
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
        </Popover.Group>
        <div className="hidden lg:flex lg:flex-1 lg:justify-end">
          <button
            onClick={handleLogout}
            className="text-sm font-semibold leading-6 text-gray-900"
          >
            {t("header.logout")} <span aria-hidden="true">&rarr;</span>
          </button>
        </div>
      </nav>
      <Dialog
        as="div"
        className="lg:hidden"
        open={mobileMenuOpen}
        onClose={setMobileMenuOpen}
      >
        <div className="fixed inset-0 z-10" />
        <Dialog.Panel className="fixed inset-y-0 right-0 z-10 w-full overflow-y-auto bg-white px-6 py-6 sm:max-w-sm sm:ring-1 sm:ring-gray-900/10">
          <div className="flex items-center justify-between">
            <a href="#" className="-m-1.5 p-1.5">
              <span className="sr-only">Portal Vecino</span>
              <img
                className="h-8 w-auto"
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ3S43EwcXkhAU4-O8_RKAncoIDTBjq8NYgBw2jpFTR9w&s"
                alt=""
              />
            </a>
            <button
              type="button"
              className="-m-2.5 rounded-md p-2.5 text-gray-700"
              onClick={handleClose}
            >
              <span className="sr-only">Close menu</span>
              <XMarkIcon className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>
          <div className="mt-6 flow-root">
            <div className="-my-6 divide-y divide-gray-500/10">
              <div className="space-y-2 py-6">
                <Disclosure as="div" className="-mx-3">
                  {({ open }) => (
                    <>
                      <Disclosure.Button className="flex w-full items-center justify-between rounded-lg py-2 pl-3 pr-3.5 text-base font-semibold leading-7 text-gray-900 hover:bg-gray-50">
                        {t("header.visits")}
                        <ChevronDownIcon
                          className={`${
                            open ? "rotate-180" : ""
                          } h-5 w-5 flex-none`}
                          aria-hidden="true"
                        />
                      </Disclosure.Button>
                      <Disclosure.Panel className="mt-2 space-y-2">
                        {visits.map((item, index) => (
                          <Link
                            key={index}
                            to={item.href}
                            className="block rounded-lg py-2 pl-6 pr-3 text-sm font-semibold leading-7 text-gray-900 hover:bg-gray-50"
                            onClick={handleClose} // Cierra el menú al hacer clic
                          >
                            {item.name}
                          </Link>
                        ))}
                      </Disclosure.Panel>
                    </>
                  )}
                </Disclosure>
                <a
                  href="#"
                  className="-mx-3 block rounded-lg px-3 py-2 text-base font-semibold leading-7 text-gray-900 hover:bg-gray-50"
                >
                  {t("header.vehicles")}
                </a>
                <a
                  href="#"
                  className="-mx-3 block rounded-lg px-3 py-2 text-base font-semibold leading-7 text-gray-900 hover:bg-gray-50"
                >
                  {t("header.delivery")}
                </a>
                <a
                  href="#"
                  className="-mx-3 block rounded-lg px-3 py-2 text-base font-semibold leading-7 text-gray-900 hover:bg-gray-50"
                >
                  {t("header.messaging")}
                </a>
                <Popover>
                  {({ close }) => (
                    <>
                      <Popover.Button
                        as="div"
                        className="flex items-center cursor-pointer mx-1  "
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
                        <ChevronDownIcon
                          className="h-5 w-5"
                          aria-hidden="true"
                        />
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
              <div className="py-6">
                <button
                  onClick={handleLogout}
                  className="-mx-3 block rounded-lg px-3 py-2.5 text-base font-semibold leading-7 text-gray-900 hover:bg-gray-50"
                >
                  {t("header.logout")}
                </button>
              </div>
            </div>
          </div>
        </Dialog.Panel>
      </Dialog>
    </header>
  );
};

export default Header;
