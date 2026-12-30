import { api } from '../config';

// The owner PIN is checked by the server, never in the browser.
// The PIN typed in the modal goes with the guarded request in this header.
const PIN_HEADER = 'X-Owner-Pin';
const PIN_ERROR_CODES = ['pin_required', 'pin_invalid', 'pin_locked'];

export const pinHeaders = (pin) => (pin ? { [PIN_HEADER]: pin } : {});

export const isPinError = (err) =>
  err?.response?.status === 403 && PIN_ERROR_CODES.includes(err.response.data?.code);

export const pinErrorMessage = (err) =>
  err?.response?.data?.error || 'PIN ya mmiliki siyo sahihi! Tafadhali jaribu tena.';

// Whether the owner has set a PIN on the server.
export const fetchPinStatus = async () => {
  try {
    const res = await api.get('/owner-pin/');
    return Boolean(res.data?.has_pin);
  } catch {
    return false;
  }
};

// Set or change the PIN. currentPin is needed when one is already set.
export const saveOwnerPin = (currentPin, newPin) =>
  api.post('/owner-pin/', { current_pin: currentPin || '', new_pin: newPin });

// Older versions kept the PIN in plain text in localStorage. Remove it.
export const forgetLocalPin = () => {
  try {
    localStorage.removeItem('duka_owner_pin');
  } catch {
    /* ignore */
  }
};
