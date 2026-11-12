import React, { createContext, useState, useContext } from 'react';

const SurveyContext = createContext();

export const useSurvey = () => useContext(SurveyContext);

export const SurveyProvider = ({ children }) => {
  const [surveys, setSurveys] = useState([
    {
      id: '1',
      siteName: 'City Center Mall',
      clientName: 'ABC Corp',
      description: 'Initial structural survey and safety walkthrough',
      priority: 'High',
      status: 'Completed',
      date: '2026-07-18',
    },
    {
      id: '2',
      siteName: 'Downtown Plaza',
      clientName: 'XYZ Ltd',
      description: 'Electrical panel and fire-exit inspection',
      priority: 'Normal',
      status: 'Pending',
      date: '2026-07-17',
    },
    {
      id: '3',
      siteName: 'Riverside Tech Park',
      clientName: 'Apex Infra',
      description: 'HVAC rooftop unit and perimeter fence check',
      priority: 'High',
      status: 'Completed',
      date: '2026-07-16',
    },
    {
      id: '4',
      siteName: 'Metro North Depot',
      clientName: 'Civic Transit',
      description: 'Lighting audit across loading bays',
      priority: 'Low',
      status: 'Pending',
      date: '2026-07-15',
    },
  ]);

  const [currentDraft, setCurrentDraft] = useState(null);

  // Global state for attachments collected from other drawer screens
  const [currentPhoto, setCurrentPhoto] = useState(null);
  const [currentLocation, setCurrentLocation] = useState(null);
  const [currentContact, setCurrentContact] = useState(null);

  const addSurvey = (survey) => {
    setSurveys((prev) => [
      {
        ...survey,
        id: Date.now().toString(),
        status: survey.status || 'Pending',
        photo: currentPhoto,
        location: currentLocation,
        contact: currentContact,
      },
      ...prev,
    ]);
    setCurrentPhoto(null);
    setCurrentLocation(null);
    setCurrentContact(null);
  };

  const updateSurvey = (id, updatedFields) => {
    setSurveys((prev) =>
      prev.map((s) =>
        s.id === id
          ? {
              ...s,
              ...updatedFields,
              photo: currentPhoto !== null ? currentPhoto : s.photo,
              location: currentLocation !== null ? currentLocation : s.location,
              contact: currentContact !== null ? currentContact : s.contact,
            }
          : s
      )
    );
    setCurrentPhoto(null);
    setCurrentLocation(null);
    setCurrentContact(null);
  };

  const toggleSurveyStatus = (id) => {
    setSurveys((prev) =>
      prev.map((s) =>
        s.id === id
          ? { ...s, status: s.status === 'Completed' ? 'Pending' : 'Completed' }
          : s
      )
    );
  };

  const deleteSurvey = (id) => {
    setSurveys((prev) => prev.filter((s) => s.id !== id));
  };

  return (
    <SurveyContext.Provider
      value={{
        surveys,
        addSurvey,
        updateSurvey,
        toggleSurveyStatus,
        deleteSurvey,
        currentDraft,
        setCurrentDraft,
        currentPhoto,
        setCurrentPhoto,
        currentLocation,
        setCurrentLocation,
        currentContact,
        setCurrentContact,
      }}
    >
      {children}
    </SurveyContext.Provider>
  );
};
