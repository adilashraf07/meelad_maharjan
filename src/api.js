import { API_BASE_URL } from './config';

/**
 * Calls the Apps Script web app with the given action + extra query params.
 * Always resolves to { status, action, data, message? } — never throws for
 * a script-level error (status: "error"), only for network failures.
 */
async function callAction(action, params = {}) {
  if (!API_BASE_URL || API_BASE_URL === 'YOUR_WEB_APP_URL_HERE') {
    throw new Error(
      'No API URL configured. Open src/config.js and paste your Apps Script Web App URL into API_BASE_URL.'
    );
  }

  const url = new URL(API_BASE_URL);
  url.searchParams.set('action', action);
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      url.searchParams.set(key, value);
    }
  });

  const response = await fetch(url.toString());
  if (!response.ok) {
    throw new Error(`Request failed (${response.status}) for action "${action}".`);
  }

  const json = await response.json();
  if (json.status === 'error') {
    throw new Error(json.message || `Unknown error for action "${action}".`);
  }
  return json.data;
}

export const api = {
  summary: () => callAction('summary'),
  groupLeaderboard: () => callAction('groupleaderboard'),
  participants: (category) => callAction('participants', { category }),
  eventRegistrations: (event) => callAction('eventregistrations', { event }),
  groupList: (group) => callAction('grouplist', { group }),
  results: (event) => callAction('results', { event }),
  posters: () => callAction('posters'),
};
