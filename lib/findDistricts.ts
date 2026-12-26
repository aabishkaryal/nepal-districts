// Other common spellings and old names, mapped to names in districts.json.
// Rukum and Nawalparasi were each split in two, so they stand for both halves.
const otherNames = new Map<string, string[]>(
  Object.entries({
    acham: ['Achham'],
    argakhanchi: ['Arghakhanchi'],
    bardia: ['Bardiya'],
    chitawan: ['Chitwan'],
    dandeldhura: ['Dadeldhura'],
    dhanusa: ['Dhanusha'],
    dolpo: ['Dolpa'],
    kabhre: ['Kavrepalanchok'],
    kapilbastu: ['Kapilvastu'],
    kavre: ['Kavrepalanchok'],
    kavrepalanchowk: ['Kavrepalanchok'],
    makawanpur: ['Makwanpur'],
    mahotari: ['Mahottari'],
    okhaldunga: ['Okhaldhunga'],
    pachthar: ['Panchthar'],
    ramechap: ['Ramechhap'],
    sankhuwasava: ['Sankhuwasabha'],
    sindhupalchowk: ['Sindhupalchok'],
    tanahu: ['Tanahun'],
    terhathum: ['Tehrathum'],
    udaypur: ['Udayapur'],

    rukum: ['Eastern Rukum', 'Western Rukum'],
    'east rukum': ['Eastern Rukum'],
    'rukum east': ['Eastern Rukum'],
    'west rukum': ['Western Rukum'],
    'rukum west': ['Western Rukum'],

    nawalparasi: ['Nawalpur', 'Parasi'],
    'east nawalparasi': ['Nawalpur'],
    'nawalparasi east': ['Nawalpur'],
    'west nawalparasi': ['Parasi'],
    'nawalparasi west': ['Parasi'],
  })
);

// Returns the index of every district the input stands for, or [] if there is none.
export function findDistricts(
  districts: { name: string }[],
  input: string
): number[] {
  const typed = input.trim().toLowerCase().replace(/\s+/g, ' ');
  const names = (otherNames.get(typed) ?? [typed]).map((n) => n.toLowerCase());
  return districts.flatMap(({ name }, index) =>
    names.includes(name.toLowerCase()) ? [index] : []
  );
}
