export const toPersianDigits = (n: string | number): string => {
  const farsiDigits = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];
  return n
    .toString()
    .replace(/[0-9]/g, (x) => farsiDigits[parseInt(x, 10)]);
};

export const toEnglishDigits = (str: string): string => {
  const persianNumbers = [/۰/g, /۱/g, /۲/g, /۳/g, /۴/g, /۵/g, /۶/g, /۷/g, /۸/g, /۹/g];
  const arabicNumbers = [/٠/g, /١/g, /٢/g, /٣/g, /٤/g, /٥/g, /٦/g, /٧/g, /٨/g, /٩/g];
  
  let result = str;
  for (let i = 0; i < 10; i++) {
    result = result.replace(persianNumbers[i], String(i)).replace(arabicNumbers[i], String(i));
  }
  return result;
};

export const isValidIranianMobile = (phone: string): boolean => {
  const eng = toEnglishDigits(phone).trim();
  return /^09[0-9]{9}$/.test(eng);
};

export const isValidPostalCode = (code: string): boolean => {
  const eng = toEnglishDigits(code).trim();
  return /^[0-9]{10}$/.test(eng);
};
