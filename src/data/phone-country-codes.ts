import rawCountries from "world-countries";

export type PhoneCountryCode = {
  name: string;
  iso2: string;
  dialCode: string;
  flagImage: string;
};

type Raw = {
  cca2?: string;
  independent?: boolean;
  unMember?: boolean;
  name?: { common?: string };
  idd?: { root?: string; suffixes?: string[] };
};

function toDialCode(idd?: { root?: string; suffixes?: string[] }) {
  if (!idd?.root) return null;
  const suffixes = idd.suffixes ?? [];
  // Single-suffix countries: +974, +880, etc. Multi-suffix (US/CA): use root only (+1).
  if (suffixes.length === 1) return `${idd.root}${suffixes[0]}`;
  return idd.root;
}

const PRIORITY_ISO = ["QA", "AE", "SA", "BH", "OM", "KW", "BD", "IN", "PK", "EG", "PH", "NP", "LK", "GB", "US"];

export const phoneCountryCodes: PhoneCountryCode[] = (rawCountries as Raw[])
  .filter((country) => country.unMember === true || country.independent === true)
  .flatMap((country) => {
    const iso2 = country.cca2?.toUpperCase();
    const dialCode = toDialCode(country.idd);
    const name = country.name?.common;
    if (!iso2 || !dialCode || !name || iso2.length !== 2) return [];
    return [
      {
        name,
        iso2,
        dialCode,
        flagImage: `https://flagcdn.com/w40/${iso2.toLowerCase()}.png`,
      },
    ];
  })
  .sort((a, b) => {
    const ai = PRIORITY_ISO.indexOf(a.iso2);
    const bi = PRIORITY_ISO.indexOf(b.iso2);
    if (ai !== -1 || bi !== -1) {
      if (ai === -1) return 1;
      if (bi === -1) return -1;
      return ai - bi;
    }
    return a.name.localeCompare(b.name);
  });

export const defaultPhoneCountry =
  phoneCountryCodes.find((c) => c.iso2 === "QA") ?? phoneCountryCodes[0];

export function findPhoneCountryByDial(dialCode: string) {
  return phoneCountryCodes.find((c) => c.dialCode === dialCode) ?? defaultPhoneCountry;
}

export function isValidLocalPhone(local: string) {
  const digits = local.replace(/\D/g, "");
  return digits.length >= 6 && digits.length <= 15;
}

export function formatFullPhone(dialCode: string, local: string) {
  const digits = local.replace(/\D/g, "");
  return `${dialCode}${digits}`;
}

export function isValidFullPhone(fullPhone: string) {
  const match = [...phoneCountryCodes]
    .sort((a, b) => b.dialCode.length - a.dialCode.length)
    .find((c) => fullPhone.startsWith(c.dialCode));
  if (!match) {
    const digits = fullPhone.replace(/\D/g, "");
    return digits.length >= 8 && digits.length <= 18;
  }
  return isValidLocalPhone(fullPhone.slice(match.dialCode.length));
}
