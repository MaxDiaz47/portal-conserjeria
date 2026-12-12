import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const ConfirmationPage = () => {
  const location = useLocation();
  const messageKey = location.state && location.state.messageKey ? location.state.messageKey : 'defaultMessageKey';
  const { t } = useTranslation("visits");

  return (
    <div className="flex flex-col items-center justify-center h-screen">
      <h1 className="text-3xl font-bold">{t(messageKey)}</h1>
      <div className="mt-16">
        <Link to="/menu" className=" px-4 py-4 hover:bg-black bg-gray-800 text-white rounded transition duration-300 ease-in-out">
          {t("visitScan.menuButton")}
        </Link>
      </div>
    </div>
  );
};

export default ConfirmationPage;

