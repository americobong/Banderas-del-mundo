// BASE DE DATOS DE BANDERAS AMPLIADA (195 países)
const banderas = {
    america: [
        // Norteamérica
        { nombre: "Antigua y Barbuda", codigo: "ag", url: "https://upload.wikimedia.org/wikipedia/commons/8/89/Flag_of_Antigua_and_Barbuda.svg" },
        { nombre: "Bahamas", codigo: "bs", url: "https://upload.wikimedia.org/wikipedia/commons/9/93/Flag_of_the_Bahamas.svg" },
        { nombre: "Barbados", codigo: "bb", url: "https://upload.wikimedia.org/wikipedia/commons/e/ef/Flag_of_Barbados.svg" },
        { nombre: "Belice", codigo: "bz", url: "https://upload.wikimedia.org/wikipedia/commons/e/e7/Flag_of_Belize.svg" },
        { nombre: "Canadá", codigo: "ca", url: "https://upload.wikimedia.org/wikipedia/commons/d/d9/Flag_of_Canada_%28Pantone%29.svg" },
        { nombre: "Costa Rica", codigo: "cr", url: "https://upload.wikimedia.org/wikipedia/commons/b/bc/Flag_of_Costa_Rica_%28state%29.svg" },
        { nombre: "Cuba", codigo: "cu", url: "https://upload.wikimedia.org/wikipedia/commons/b/bd/Flag_of_Cuba.svg" },
        { nombre: "Dominica", codigo: "dm", url: "https://upload.wikimedia.org/wikipedia/commons/c/c4/Flag_of_Dominica.svg" },
        { nombre: "El Salvador", codigo: "sv", url: "https://upload.wikimedia.org/wikipedia/commons/3/34/Flag_of_El_Salvador.svg" },
        { nombre: "Estados Unidos", codigo: "us", url: "https://upload.wikimedia.org/wikipedia/commons/a/a4/Flag_of_the_United_States.svg" },
        { nombre: "Granada", codigo: "gd", url: "https://upload.wikimedia.org/wikipedia/commons/b/bc/Flag_of_Grenada.svg" },
        { nombre: "Guatemala", codigo: "gt", url: "https://upload.wikimedia.org/wikipedia/commons/e/ec/Flag_of_Guatemala.svg" },
        { nombre: "Haití", codigo: "ht", url: "https://upload.wikimedia.org/wikipedia/commons/5/56/Flag_of_Haiti.svg" },
        { nombre: "Honduras", codigo: "hn", url: "https://upload.wikimedia.org/wikipedia/commons/8/82/Flag_of_Honduras.svg" },
        { nombre: "Jamaica", codigo: "jm", url: "https://upload.wikimedia.org/wikipedia/commons/0/0a/Flag_of_Jamaica.svg" },
        { nombre: "México", codigo: "mx", url: "https://upload.wikimedia.org/wikipedia/commons/f/fc/Flag_of_Mexico.svg" },
        { nombre: "Nicaragua", codigo: "ni", url: "https://upload.wikimedia.org/wikipedia/commons/1/19/Flag_of_Nicaragua.svg" },
        { nombre: "Panamá", codigo: "pa", url: "https://upload.wikimedia.org/wikipedia/commons/a/ab/Flag_of_Panama.svg" },
        { nombre: "Puerto Rico", codigo: "pr", url: "https://upload.wikimedia.org/wikipedia/commons/2/28/Flag_of_Puerto_Rico.svg" },
        { nombre: "República Dominicana", codigo: "do", url: "https://upload.wikimedia.org/wikipedia/commons/9/9f/Flag_of_the_Dominican_Republic.svg" },
        { nombre: "San Cristóbal y Nieves", codigo: "kn", url: "https://upload.wikimedia.org/wikipedia/commons/f/fe/Flag_of_Saint_Kitts_and_Nevis.svg" },
        { nombre: "San Vicente y las Granadinas", codigo: "vc", url: "https://upload.wikimedia.org/wikipedia/commons/6/6d/Flag_of_Saint_Vincent_and_the_Grenadines.svg" },
        { nombre: "Santa Lucía", codigo: "lc", url: "https://upload.wikimedia.org/wikipedia/commons/9/9f/Flag_of_Saint_Lucia.svg" },
        { nombre: "Trinidad y Tobago", codigo: "tt", url: "https://upload.wikimedia.org/wikipedia/commons/6/64/Flag_of_Trinidad_and_Tobago.svg" },
        // Sudamérica
        { nombre: "Argentina", codigo: "ar", url: "https://upload.wikimedia.org/wikipedia/commons/1/1a/Flag_of_Argentina.svg" },
        { nombre: "Bolivia", codigo: "bo", url: "https://upload.wikimedia.org/wikipedia/commons/4/48/Flag_of_Bolivia.svg" },
        { nombre: "Brasil", codigo: "br", url: "https://upload.wikimedia.org/wikipedia/commons/0/05/Flag_of_Brazil.svg" },
        { nombre: "Chile", codigo: "cl", url: "https://upload.wikimedia.org/wikipedia/commons/7/78/Flag_of_Chile.svg" },
        { nombre: "Colombia", codigo: "co", url: "https://upload.wikimedia.org/wikipedia/commons/2/21/Flag_of_Colombia.svg" },
        { nombre: "Ecuador", codigo: "ec", url: "https://upload.wikimedia.org/wikipedia/commons/e/e8/Flag_of_Ecuador.svg" },
        { nombre: "Guyana", codigo: "gy", url: "https://upload.wikimedia.org/wikipedia/commons/9/99/Flag_of_Guyana.svg" },
        { nombre: "Paraguay", codigo: "py", url: "https://upload.wikimedia.org/wikipedia/commons/2/27/Flag_of_Paraguay.svg" },
        { nombre: "Perú", codigo: "pe", url: "https://upload.wikimedia.org/wikipedia/commons/c/cf/Flag_of_Peru.svg" },
        { nombre: "Surinam", codigo: "sr", url: "https://upload.wikimedia.org/wikipedia/commons/6/60/Flag_of_Suriname.svg" },
        { nombre: "Uruguay", codigo: "uy", url: "https://upload.wikimedia.org/wikipedia/commons/f/fe/Flag_of_Uruguay.svg" },
        { nombre: "Venezuela", codigo: "ve", url: "https://upload.wikimedia.org/wikipedia/commons/0/06/Flag_of_Venezuela.svg" }
    ],
    europa: [
        { nombre: "Albania", codigo: "al", url: "https://upload.wikimedia.org/wikipedia/commons/3/36/Flag_of_Albania.svg" },
        { nombre: "Alemania", codigo: "de", url: "https://upload.wikimedia.org/wikipedia/commons/b/ba/Flag_of_Germany.svg" },
        { nombre: "Andorra", codigo: "ad", url: "https://upload.wikimedia.org/wikipedia/commons/1/19/Flag_of_Andorra.svg" },
        { nombre: "Armenia", codigo: "am", url: "https://upload.wikimedia.org/wikipedia/commons/2/2f/Flag_of_Armenia.svg" },
        { nombre: "Austria", codigo: "at", url: "https://upload.wikimedia.org/wikipedia/commons/4/41/Flag_of_Austria.svg" },
        { nombre: "Azerbaiyán", codigo: "az", url: "https://upload.wikimedia.org/wikipedia/commons/d/dd/Flag_of_Azerbaijan.svg" },
        { nombre: "Bélgica", codigo: "be", url: "https://upload.wikimedia.org/wikipedia/commons/6/65/Flag_of_Belgium.svg" },
        { nombre: "Bielorrusia", codigo: "by", url: "https://upload.wikimedia.org/wikipedia/commons/8/85/Flag_of_Belarus.svg" },
        { nombre: "Bosnia y Herzegovina", codigo: "ba", url: "https://upload.wikimedia.org/wikipedia/commons/b/bf/Flag_of_Bosnia_and_Herzegovina.svg" },
        { nombre: "Bulgaria", codigo: "bg", url: "https://upload.wikimedia.org/wikipedia/commons/9/9a/Flag_of_Bulgaria.svg" },
        { nombre: "Chipre", codigo: "cy", url: "https://upload.wikimedia.org/wikipedia/commons/d/d4/Flag_of_Cyprus.svg" },
        { nombre: "Croacia", codigo: "hr", url: "https://upload.wikimedia.org/wikipedia/commons/1/1b/Flag_of_Croatia.svg" },
        { nombre: "Dinamarca", codigo: "dk", url: "https://upload.wikimedia.org/wikipedia/commons/9/9c/Flag_of_Denmark.svg" },
        { nombre: "Eslovaquia", codigo: "sk", url: "https://upload.wikimedia.org/wikipedia/commons/e/e6/Flag_of_Slovakia.svg" },
        { nombre: "Eslovenia", codigo: "si", url: "https://upload.wikimedia.org/wikipedia/commons/f/f0/Flag_of_Slovenia.svg" },
        { nombre: "España", codigo: "es", url: "https://upload.wikimedia.org/wikipedia/commons/9/9a/Flag_of_Spain.svg" },
        { nombre: "Estonia", codigo: "ee", url: "https://upload.wikimedia.org/wikipedia/commons/8/8f/Flag_of_Estonia.svg" },
        { nombre: "Finlandia", codigo: "fi", url: "https://upload.wikimedia.org/wikipedia/commons/b/bc/Flag_of_Finland.svg" },
        { nombre: "Francia", codigo: "fr", url: "https://upload.wikimedia.org/wikipedia/commons/c/c3/Flag_of_France.svg" },
        { nombre: "Georgia", codigo: "ge", url: "https://upload.wikimedia.org/wikipedia/commons/0/0f/Flag_of_Georgia.svg" },
        { nombre: "Grecia", codigo: "gr", url: "https://upload.wikimedia.org/wikipedia/commons/5/5c/Flag_of_Greece.svg" },
        { nombre: "Hungría", codigo: "hu", url: "https://upload.wikimedia.org/wikipedia/commons/c/c1/Flag_of_Hungary.svg" },
        { nombre: "Irlanda", codigo: "ie", url: "https://upload.wikimedia.org/wikipedia/commons/4/45/Flag_of_Ireland.svg" },
        { nombre: "Islandia", codigo: "is", url: "https://upload.wikimedia.org/wikipedia/commons/c/ce/Flag_of_Iceland.svg" },
        { nombre: "Italia", codigo: "it", url: "https://upload.wikimedia.org/wikipedia/commons/0/03/Flag_of_Italy.svg" },
        { nombre: "Letonia", codigo: "lv", url: "https://upload.wikimedia.org/wikipedia/commons/8/84/Flag_of_Latvia.svg" },
        { nombre: "Liechtenstein", codigo: "li", url: "https://upload.wikimedia.org/wikipedia/commons/4/47/Flag_of_Liechtenstein.svg" },
        { nombre: "Lituania", codigo: "lt", url: "https://upload.wikimedia.org/wikipedia/commons/1/11/Flag_of_Lithuania.svg" },
        { nombre: "Luxemburgo", codigo: "lu", url: "https://upload.wikimedia.org/wikipedia/commons/d/da/Flag_of_Luxembourg.svg" },
        { nombre: "Malta", codigo: "mt", url: "https://upload.wikimedia.org/wikipedia/commons/7/73/Flag_of_Malta.svg" },
        { nombre: "Moldavia", codigo: "md", url: "https://upload.wikimedia.org/wikipedia/commons/2/27/Flag_of_Moldova.svg" },
        { nombre: "Mónaco", codigo: "mc", url: "https://upload.wikimedia.org/wikipedia/commons/e/ea/Flag_of_Monaco.svg" },
        { nombre: "Montenegro", codigo: "me", url: "https://upload.wikimedia.org/wikipedia/commons/6/64/Flag_of_Montenegro.svg" },
        { nombre: "Noruega", codigo: "no", url: "https://upload.wikimedia.org/wikipedia/commons/d/d9/Flag_of_Norway.svg" },
        { nombre: "Países Bajos", codigo: "nl", url: "https://upload.wikimedia.org/wikipedia/commons/2/20/Flag_of_the_Netherlands.svg" },
        { nombre: "Polonia", codigo: "pl", url: "https://upload.wikimedia.org/wikipedia/commons/1/12/Flag_of_Poland.svg" },
        { nombre: "Portugal", codigo: "pt", url: "https://upload.wikimedia.org/wikipedia/commons/5/5c/Flag_of_Portugal.svg" },
        { nombre: "Reino Unido", codigo: "gb", url: "https://upload.wikimedia.org/wikipedia/commons/a/ae/Flag_of_the_United_Kingdom.svg" },
        { nombre: "República Checa", codigo: "cz", url: "https://upload.wikimedia.org/wikipedia/commons/c/cb/Flag_of_the_Czech_Republic.svg" },
        { nombre: "Rumania", codigo: "ro", url: "https://upload.wikimedia.org/wikipedia/commons/7/73/Flag_of_Romania.svg" },
        { nombre: "Rusia", codigo: "ru", url: "https://upload.wikimedia.org/wikipedia/commons/f/f3/Flag_of_Russia.svg" },
        { nombre: "San Marino", codigo: "sm", url: "https://upload.wikimedia.org/wikipedia/commons/b/b1/Flag_of_San_Marino.svg" },
        { nombre: "Serbia", codigo: "rs", url: "https://upload.wikimedia.org/wikipedia/commons/f/ff/Flag_of_Serbia.svg" },
        { nombre: "Suecia", codigo: "se", url: "https://upload.wikimedia.org/wikipedia/commons/4/4c/Flag_of_Sweden.svg" },
        { nombre: "Suiza", codigo: "ch", url: "https://upload.wikimedia.org/wikipedia/commons/f/f3/Flag_of_Switzerland.svg" },
        { nombre: "Ucrania", codigo: "ua", url: "https://upload.wikimedia.org/wikipedia/commons/4/49/Flag_of_Ukraine.svg" },
        { nombre: "Vaticano", codigo: "va", url: "https://upload.wikimedia.org/wikipedia/commons/0/00/Flag_of_the_Vatican_City.svg" }
    ],
    asia: [
        { nombre: "Afganistán", codigo: "af", url: "https://upload.wikimedia.org/wikipedia/commons/c/cd/Flag_of_Afghanistan_%282013%E2%80%932021%29.svg" },
        { nombre: "Arabia Saudita", codigo: "sa", url: "https://upload.wikimedia.org/wikipedia/commons/0/0d/Flag_of_Saudi_Arabia.svg" },
        { nombre: "Bangladesh", codigo: "bd", url: "https://upload.wikimedia.org/wikipedia/commons/f/f9/Flag_of_Bangladesh.svg" },
        { nombre: "Baréin", codigo: "bh", url: "https://upload.wikimedia.org/wikipedia/commons/2/2c/Flag_of_Bahrain.svg" },
        { nombre: "Birmania", codigo: "mm", url: "https://upload.wikimedia.org/wikipedia/commons/8/8c/Flag_of_Myanmar.svg" },
        { nombre: "Brunéi", codigo: "bn", url: "https://upload.wikimedia.org/wikipedia/commons/9/9c/Flag_of_Brunei.svg" },
        { nombre: "Bután", codigo: "bt", url: "https://upload.wikimedia.org/wikipedia/commons/9/91/Flag_of_Bhutan.svg" },
        { nombre: "Camboya", codigo: "kh", url: "https://upload.wikimedia.org/wikipedia/commons/8/83/Flag_of_Cambodia.svg" },
        { nombre: "Catar", codigo: "qa", url: "https://upload.wikimedia.org/wikipedia/commons/6/65/Flag_of_Qatar.svg" },
        { nombre: "China", codigo: "cn", url: "https://upload.wikimedia.org/wikipedia/commons/f/fa/Flag_of_the_People%27s_Republic_of_China.svg" },
        { nombre: "Corea del Norte", codigo: "kp", url: "https://upload.wikimedia.org/wikipedia/commons/5/51/Flag_of_North_Korea.svg" },
        { nombre: "Corea del Sur", codigo: "kr", url: "https://upload.wikimedia.org/wikipedia/commons/0/09/Flag_of_South_Korea.svg" },
        { nombre: "Emiratos Árabes Unidos", codigo: "ae", url: "https://upload.wikimedia.org/wikipedia/commons/c/cb/Flag_of_the_United_Arab_Emirates.svg" },
        { nombre: "Filipinas", codigo: "ph", url: "https://upload.wikimedia.org/wikipedia/commons/9/99/Flag_of_the_Philippines.svg" },
        { nombre: "India", codigo: "in", url: "https://upload.wikimedia.org/wikipedia/commons/4/41/Flag_of_India.svg" },
        { nombre: "Indonesia", codigo: "id", url: "https://upload.wikimedia.org/wikipedia/commons/9/9f/Flag_of_Indonesia.svg" },
        { nombre: "Irak", codigo: "iq", url: "https://upload.wikimedia.org/wikipedia/commons/f/f6/Flag_of_Iraq.svg" },
        { nombre: "Irán", codigo: "ir", url: "https://upload.wikimedia.org/wikipedia/commons/c/ca/Flag_of_Iran.svg" },
        { nombre: "Israel", codigo: "il", url: "https://upload.wikimedia.org/wikipedia/commons/d/d4/Flag_of_Israel.svg" },
        { nombre: "Japón", codigo: "jp", url: "https://upload.wikimedia.org/wikipedia/commons/9/9e/Flag_of_Japan.svg" },
        { nombre: "Jordania", codigo: "jo", url: "https://upload.wikimedia.org/wikipedia/commons/c/c0/Flag_of_Jordan.svg" },
        { nombre: "Kazajistán", codigo: "kz", url: "https://upload.wikimedia.org/wikipedia/commons/d/d3/Flag_of_Kazakhstan.svg" },
        { nombre: "Kuwait", codigo: "kw", url: "https://upload.wikimedia.org/wikipedia/commons/a/aa/Flag_of_Kuwait.svg" },
        { nombre: "Laos", codigo: "la", url: "https://upload.wikimedia.org/wikipedia/commons/5/56/Flag_of_Laos.svg" },
        { nombre: "Líbano", codigo: "lb", url: "https://upload.wikimedia.org/wikipedia/commons/5/59/Flag_of_Lebanon.svg" },
        { nombre: "Malasia", codigo: "my", url: "https://upload.wikimedia.org/wikipedia/commons/6/66/Flag_of_Malaysia.svg" },
        { nombre: "Maldivas", codigo: "mv", url: "https://upload.wikimedia.org/wikipedia/commons/0/0f/Flag_of_Maldives.svg" },
        { nombre: "Mongolia", codigo: "mn", url: "https://upload.wikimedia.org/wikipedia/commons/4/4c/Flag_of_Mongolia.svg" },
        { nombre: "Nepal", codigo: "np", url: "https://upload.wikimedia.org/wikipedia/commons/9/9b/Flag_of_Nepal.svg" },
        { nombre: "Omán", codigo: "om", url: "https://upload.wikimedia.org/wikipedia/commons/d/dd/Flag_of_Oman.svg" },
        { nombre: "Pakistán", codigo: "pk", url: "https://upload.wikimedia.org/wikipedia/commons/3/32/Flag_of_Pakistan.svg" },
        { nombre: "Palestina", codigo: "ps", url: "https://upload.wikimedia.org/wikipedia/commons/0/00/Flag_of_Palestine.svg" },
        { nombre: "Singapur", codigo: "sg", url: "https://upload.wikimedia.org/wikipedia/commons/4/48/Flag_of_Singapore.svg" },
        { nombre: "Siria", codigo: "sy", url: "https://upload.wikimedia.org/wikipedia/commons/5/53/Flag_of_Syria.svg" },
        { nombre: "Sri Lanka", codigo: "lk", url: "https://upload.wikimedia.org/wikipedia/commons/1/11/Flag_of_Sri_Lanka.svg" },
        { nombre: "Tailandia", codigo: "th", url: "https://upload.wikimedia.org/wikipedia/commons/a/a9/Flag_of_Thailand.svg" },
        { nombre: "Taiwán", codigo: "tw", url: "https://upload.wikimedia.org/wikipedia/commons/7/72/Flag_of_the_Republic_of_China.svg" },
        { nombre: "Tayikistán", codigo: "tj", url: "https://upload.wikimedia.org/wikipedia/commons/d/d0/Flag_of_Tajikistan.svg" },
        { nombre: "Timor Oriental", codigo: "tl", url: "https://upload.wikimedia.org/wikipedia/commons/2/26/Flag_of_East_Timor.svg" },
        { nombre: "Turkmenistán", codigo: "tm", url: "https://upload.wikimedia.org/wikipedia/commons/1/1b/Flag_of_Turkmenistan.svg" },
        { nombre: "Turquía", codigo: "tr", url: "https://upload.wikimedia.org/wikipedia/commons/b/b4/Flag_of_Turkey.svg" },
        { nombre: "Uzbekistán", codigo: "uz", url: "https://upload.wikimedia.org/wikipedia/commons/8/84/Flag_of_Uzbekistan.svg" },
        { nombre: "Vietnam", codigo: "vn", url: "https://upload.wikimedia.org/wikipedia/commons/2/21/Flag_of_Vietnam.svg" },
        { nombre: "Yemen", codigo: "ye", url: "https://upload.wikimedia.org/wikipedia/commons/8/89/Flag_of_Yemen.svg" }
    ],
    africa: [
        { nombre: "Angola", codigo: "ao", url: "https://upload.wikimedia.org/wikipedia/commons/9/9d/Flag_of_Angola.svg" },
        { nombre: "Argelia", codigo: "dz", url: "https://upload.wikimedia.org/wikipedia/commons/7/77/Flag_of_Algeria.svg" },
        { nombre: "Benín", codigo: "bj", url: "https://upload.wikimedia.org/wikipedia/commons/0/0a/Flag_of_Benin.svg" },
        { nombre: "Botsuana", codigo: "bw", url: "https://upload.wikimedia.org/wikipedia/commons/f/fa/Flag_of_Botswana.svg" },
        { nombre: "Burkina Faso", codigo: "bf", url: "https://upload.wikimedia.org/wikipedia/commons/3/31/Flag_of_Burkina_Faso.svg" },
        { nombre: "Burundi", codigo: "bi", url: "https://upload.wikimedia.org/wikipedia/commons/5/50/Flag_of_Burundi.svg" },
        { nombre: "Cabo Verde", codigo: "cv", url: "https://upload.wikimedia.org/wikipedia/commons/3/38/Flag_of_Cape_Verde.svg" },
        { nombre: "Camerún", codigo: "cm", url: "https://upload.wikimedia.org/wikipedia/commons/4/4f/Flag_of_Cameroon.svg" },
        { nombre: "Chad", codigo: "td", url: "https://upload.wikimedia.org/wikipedia/commons/4/4b/Flag_of_Chad.svg" },
        { nombre: "Comoras", codigo: "km", url: "https://upload.wikimedia.org/wikipedia/commons/9/94/Flag_of_the_Comoros.svg" },
        { nombre: "Costa de Marfil", codigo: "ci", url: "https://upload.wikimedia.org/wikipedia/commons/f/fe/Flag_of_C%C3%B4te_d%27Ivoire.svg" },
        { nombre: "Egipto", codigo: "eg", url: "https://upload.wikimedia.org/wikipedia/commons/f/fe/Flag_of_Egypt.svg" },
        { nombre: "Eritrea", codigo: "er", url: "https://upload.wikimedia.org/wikipedia/commons/2/29/Flag_of_Eritrea.svg" },
        { nombre: "Etiopía", codigo: "et", url: "https://upload.wikimedia.org/wikipedia/commons/7/71/Flag_of_Ethiopia.svg" },
        { nombre: "Gabón", codigo: "ga", url: "https://upload.wikimedia.org/wikipedia/commons/0/04/Flag_of_Gabon.svg" },
        { nombre: "Gambia", codigo: "gm", url: "https://upload.wikimedia.org/wikipedia/commons/7/77/Flag_of_The_Gambia.svg" },
        { nombre: "Ghana", codigo: "gh", url: "https://upload.wikimedia.org/wikipedia/commons/1/19/Flag_of_Ghana.svg" },
        { nombre: "Guinea", codigo: "gn", url: "https://upload.wikimedia.org/wikipedia/commons/e/ed/Flag_of_Guinea.svg" },
        { nombre: "Guinea-Bisáu", codigo: "gw", url: "https://upload.wikimedia.org/wikipedia/commons/0/01/Flag_of_Guinea-Bissau.svg" },
        { nombre: "Guinea Ecuatorial", codigo: "gq", url: "https://upload.wikimedia.org/wikipedia/commons/3/31/Flag_of_Equatorial_Guinea.svg" },
        { nombre: "Kenia", codigo: "ke", url: "https://upload.wikimedia.org/wikipedia/commons/4/49/Flag_of_Kenya.svg" },
        { nombre: "Lesoto", codigo: "ls", url: "https://upload.wikimedia.org/wikipedia/commons/4/4a/Flag_of_Lesotho.svg" },
        { nombre: "Liberia", codigo: "lr", url: "https://upload.wikimedia.org/wikipedia/commons/b/b8/Flag_of_Liberia.svg" },
        { nombre: "Libia", codigo: "ly", url: "https://upload.wikimedia.org/wikipedia/commons/0/05/Flag_of_Libya.svg" },
        { nombre: "Madagascar", codigo: "mg", url: "https://upload.wikimedia.org/wikipedia/commons/b/bc/Flag_of_Madagascar.svg" },
        { nombre: "Malaui", codigo: "mw", url: "https://upload.wikimedia.org/wikipedia/commons/d/d1/Flag_of_Malawi.svg" },
        { nombre: "Malí", codigo: "ml", url: "https://upload.wikimedia.org/wikipedia/commons/9/92/Flag_of_Mali.svg" },
        { nombre: "Marruecos", codigo: "ma", url: "https://upload.wikimedia.org/wikipedia/commons/2/2c/Flag_of_Morocco.svg" },
        { nombre: "Mauricio", codigo: "mu", url: "https://upload.wikimedia.org/wikipedia/commons/7/77/Flag_of_Mauritius.svg" },
        { nombre: "Mauritania", codigo: "mr", url: "https://upload.wikimedia.org/wikipedia/commons/4/43/Flag_of_Mauritania.svg" },
        { nombre: "Mozambique", codigo: "mz", url: "https://upload.wikimedia.org/wikipedia/commons/d/d0/Flag_of_Mozambique.svg" },
        { nombre: "Namibia", codigo: "na", url: "https://upload.wikimedia.org/wikipedia/commons/0/00/Flag_of_Namibia.svg" },
        { nombre: "Níger", codigo: "ne", url: "https://upload.wikimedia.org/wikipedia/commons/f/f4/Flag_of_Niger.svg" },
        { nombre: "Nigeria", codigo: "ng", url: "https://upload.wikimedia.org/wikipedia/commons/7/79/Flag_of_Nigeria.svg" },
        { nombre: "República Centroafricana", codigo: "cf", url: "https://upload.wikimedia.org/wikipedia/commons/6/6f/Flag_of_the_Central_African_Republic.svg" },
        { nombre: "República del Congo", codigo: "cg", url: "https://upload.wikimedia.org/wikipedia/commons/9/92/Flag_of_the_Republic_of_the_Congo.svg" },
        { nombre: "República Democrática del Congo", codigo: "cd", url: "https://upload.wikimedia.org/wikipedia/commons/6/6f/Flag_of_the_Democratic_Republic_of_the_Congo.svg" },
        { nombre: "Ruanda", codigo: "rw", url: "https://upload.wikimedia.org/wikipedia/commons/1/17/Flag_of_Rwanda.svg" },
        { nombre: "Santo Tomé y Príncipe", codigo: "st", url: "https://upload.wikimedia.org/wikipedia/commons/4/4f/Flag_of_Sao_Tome_and_Principe.svg" },
        { nombre: "Senegal", codigo: "sn", url: "https://upload.wikimedia.org/wikipedia/commons/f/fd/Flag_of_Senegal.svg" },
        { nombre: "Seychelles", codigo: "sc", url: "https://upload.wikimedia.org/wikipedia/commons/f/fc/Flag_of_Seychelles.svg" },
        { nombre: "Sierra Leona", codigo: "sl", url: "https://upload.wikimedia.org/wikipedia/commons/1/17/Flag_of_Sierra_Leone.svg" },
        { nombre: "Somalia", codigo: "so", url: "https://upload.wikimedia.org/wikipedia/commons/a/a0/Flag_of_Somalia.svg" },
        { nombre: "Suazilandia", codigo: "sz", url: "https://upload.wikimedia.org/wikipedia/commons/f/fb/Flag_of_Eswatini.svg" },
        { nombre: "Sudáfrica", codigo: "za", url: "https://upload.wikimedia.org/wikipedia/commons/a/af/Flag_of_South_Africa.svg" },
        { nombre: "Sudán", codigo: "sd", url: "https://upload.wikimedia.org/wikipedia/commons/0/01/Flag_of_Sudan.svg" },
        { nombre: "Sudán del Sur", codigo: "ss", url: "https://upload.wikimedia.org/wikipedia/commons/7/7a/Flag_of_South_Sudan.svg" },
        { nombre: "Tanzania", codigo: "tz", url: "https://upload.wikimedia.org/wikipedia/commons/3/38/Flag_of_Tanzania.svg" },
        { nombre: "Togo", codigo: "tg", url: "https://upload.wikimedia.org/wikipedia/commons/6/68/Flag_of_Togo.svg" },
        { nombre: "Túnez", codigo: "tn", url: "https://upload.wikimedia.org/wikipedia/commons/c/ce/Flag_of_Tunisia.svg" },
        { nombre: "Uganda", codigo: "ug", url: "https://upload.wikimedia.org/wikipedia/commons/4/4e/Flag_of_Uganda.svg" },
        { nombre: "Yibuti", codigo: "dj", url: "https://upload.wikimedia.org/wikipedia/commons/3/34/Flag_of_Djibouti.svg" },
        { nombre: "Zambia", codigo: "zm", url: "https://upload.wikimedia.org/wikipedia/commons/0/06/Flag_of_Zambia.svg" },
        { nombre: "Zimbabue", codigo: "zw", url: "https://upload.wikimedia.org/wikipedia/commons/6/6a/Flag_of_Zimbabwe.svg" }
    ],
    oceania: [
        { nombre: "Australia", codigo: "au", url: "https://upload.wikimedia.org/wikipedia/commons/b/b9/Flag_of_Australia.svg" },
        { nombre: "Fiyi", codigo: "fj", url: "https://upload.wikimedia.org/wikipedia/commons/b/ba/Flag_of_Fiji.svg" },
        { nombre: "Islas Marshall", codigo: "mh", url: "https://upload.wikimedia.org/wikipedia/commons/2/2e/Flag_of_the_Marshall_Islands.svg" },
        { nombre: "Islas Salomón", codigo: "sb", url: "https://upload.wikimedia.org/wikipedia/commons/7/74/Flag_of_the_Solomon_Islands.svg" },
        { nombre: "Kiribati", codigo: "ki", url: "https://upload.wikimedia.org/wikipedia/commons/d/d3/Flag_of_Kiribati.svg" },
        { nombre: "Micronesia", codigo: "fm", url: "https://upload.wikimedia.org/wikipedia/commons/e/e4/Flag_of_the_Federated_States_of_Micronesia.svg" },
        { nombre: "Nauru", codigo: "nr", url: "https://upload.wikimedia.org/wikipedia/commons/d/d0/Flag_of_Nauru.svg" },
        { nombre: "Nueva Zelanda", codigo: "nz", url: "https://upload.wikimedia.org/wikipedia/commons/3/3e/Flag_of_New_Zealand.svg" },
        { nombre: "Palaos", codigo: "pw", url: "https://upload.wikimedia.org/wikipedia/commons/4/48/Flag_of_Palau.svg" },
        { nombre: "Papúa Nueva Guinea", codigo: "pg", url: "https://upload.wikimedia.org/wikipedia/commons/e/e3/Flag_of_Papua_New_Guinea.svg" },
        { nombre: "Samoa", codigo: "ws", url: "https://upload.wikimedia.org/wikipedia/commons/3/31/Flag_of_Samoa.svg" },
        { nombre: "Tonga", codigo: "to", url: "https://upload.wikimedia.org/wikipedia/commons/9/9a/Flag_of_Tonga.svg" },
        { nombre: "Tuvalu", codigo: "tv", url: "https://upload.wikimedia.org/wikipedia/commons/3/38/Flag_of_Tuvalu.svg" },
        { nombre: "Vanuatu", codigo: "vu", url: "https://upload.wikimedia.org/wikipedia/commons/b/bc/Flag_of_Vanuatu.svg" },
        { nombre: "Samoa Americana", codigo: "as", url: "https://upload.wikimedia.org/wikipedia/commons/8/87/Flag_of_American_Samoa.svg" },
        { nombre: "Guam", codigo: "gu", url: "https://upload.wikimedia.org/wikipedia/commons/0/07/Flag_of_Guam.svg" },
        { nombre: "Islas Cook", codigo: "ck", url: "https://upload.wikimedia.org/wikipedia/commons/3/35/Flag_of_the_Cook_Islands.svg" },
        { nombre: "Niue", codigo: "nu", url: "https://upload.wikimedia.org/wikipedia/commons/0/01/Flag_of_Niue.svg" }
    ]
};

// VARIABLES GLOBALES
let puntos = 0;
let banderaActual = null;
let banderaRetoActual = null;
let todasLasBanderas = [];
let opcionesReto = [];

// INICIALIZAR
function init() {
    // Combinar todas las banderas para el reto
    Object.values(banderas).forEach(continente => {
        todasLasBanderas = todasLasBanderas.concat(continente);
    });
}

// NAVEGACIÓN
function mostrarPantalla(id) {
    document.querySelectorAll('.pantalla').forEach(p => p.classList.remove('activa'));
    document.getElementById(id).classList.add('activa');
}

function volverInicio() {
    mostrarPantalla('pantalla-inicio');
}

function mostrarMenu() {
    mostrarPantalla('pantalla-menu');
}

function volverMenu() {
    // Detener cualquier audio
    window.speechSynthesis.cancel();
    mostrarPantalla('pantalla-menu');
}

// MOSTRAR BANDERAS POR CONTINENTE
function mostrarBanderas(continente) {
    const contenedor = document.getElementById('lista-banderas');
    const titulo = document.getElementById('titulo-continente');
    const lista = [...banderas[continente]]; // Copia para no modificar original
    
    // Ordenar alfabéticamente
    lista.sort((a, b) => a.nombre.localeCompare(b.nombre));
    
    titulo.textContent = `Banderas de ${continente.charAt(0).toUpperCase() + continente.slice(1)}`;
    contenedor.innerHTML = '';
    
    lista.forEach(bandera => {
        const div = document.createElement('div');
        div.className = 'bandera-item';
        div.innerHTML = `
            <img src="${bandera.url}" alt="${bandera.nombre}" loading="lazy">
            <p>${bandera.nombre}</p>
        `;
        div.onclick = () => abrirModal(bandera);
        contenedor.appendChild(div);
    });
    
    mostrarPantalla('pantalla-banderas');
}

// MODAL
function abrirModal(bandera) {
    banderaActual = bandera;
    document.getElementById('modal-bandera').src = bandera.url;
    document.getElementById('modal-nombre').textContent = bandera.nombre;
    document.getElementById('modal').classList.add('activo');
    
    // Reproducir automáticamente
    setTimeout(() => reproducirNombre(), 500);
}

function cerrarModal() {
    document.getElementById('modal').classList.remove('activo');
    window.speechSynthesis.cancel();
}

// SÍNTESIS DE VOZ
function reproducirNombre() {
    if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        
        const utterance = new SpeechSynthesisUtterance(banderaActual.nombre);
        utterance.lang = 'es-ES';
        utterance.rate = 0.8;
        utterance.pitch = 1.2;
        
        window.speechSynthesis.speak(utterance);
    }
}

// MODO RETO - COMPLETAMENTE POR AUDIO
function mostrarReto() {
    puntos = 0;
    document.getElementById('puntos').textContent = puntos;
    mostrarPantalla('pantalla-reto');
    nuevaBanderaReto();
}

function nuevaBanderaReto() {
    // Resetear UI
    document.getElementById('bandera-revelada').style.display = 'none';
    document.getElementById('resultado-reto').innerHTML = '';
    document.getElementById('btn-siguiente').style.display = 'none';
    document.getElementById('btn-escuchar').style.display = 'inline-block';
    document.querySelector('.instruccion-audio').textContent = 'Toca el botón de arriba 👆';
    
    // Seleccionar bandera aleatoria
    const indice = Math.floor(Math.random() * todasLasBanderas.length);
    banderaRetoActual = todasLasBanderas[indice];
    
    // Seleccionar 3 opciones incorrectas aleatorias
    opcionesReto = [banderaRetoActual];
    while (opcionesReto.length < 4) {
        const random = todasLasBanderas[Math.floor(Math.random() * todasLasBanderas.length)];
        if (!opcionesReto.find(o => o.nombre === random.nombre)) {
            opcionesReto.push(random);
        }
    }
    
    // Mezclar opciones
    opcionesReto.sort(() => Math.random() - 0.5);
    
    // Crear botones de audio (sin texto visible, solo icono de audio)
    const contenedorOpciones = document.getElementById('opciones-reto');
    contenedorOpciones.innerHTML = '';
    
    opcionesReto.forEach((opcion, index) => {
        const btn = document.createElement('button');
        btn.className = 'opcion-audio';
        btn.innerHTML = `🔊 Opción ${index + 1}`;
        btn.onclick = () => reproducirOpcion(opcion, btn);
        btn.dataset.nombre = opcion.nombre;
        contenedorOpciones.appendChild(btn);
    });
}

// Reproducir la pregunta inicial
function reproducirPregunta() {
    if (!('speechSynthesis' in window)) {
        alert('Tu dispositivo no soporta audio');
        return;
    }
    
    window.speechSynthesis.cancel();
    
    const utterance = new SpeechSynthesisUtterance('¿De qué país es esta bandera? Escucha las opciones y elige la correcta.');
    utterance.lang = 'es-ES';
    utterance.rate = 0.8;
    utterance.pitch = 1.2;
    
    utterance.onend = () => {
        // Mostrar la bandera después de la pregunta
        document.getElementById('bandera-revelada').style.display = 'block';
        document.getElementById('bandera-reto').src = banderaRetoActual.url;
        document.querySelector('.instruccion-audio').textContent = 'Toca los botones para escuchar las opciones';
        
        // Reproducir opciones automáticamente
        reproducirTodasLasOpciones();
    };
    
    window.speechSynthesis.speak(utterance);
    
    // Ocultar botón de escuchar mientras suena
    document.getElementById('btn-escuchar').style.display = 'none';
}

// Reproducir todas las opciones en secuencia
function reproducirTodasLasOpciones() {
    let delay = 500;
    
    opcionesReto.forEach((opcion, index) => {
        setTimeout(() => {
            const utterance = new SpeechSynthesisUtterance(`Opción ${index + 1}: ${opcion.nombre}`);
            utterance.lang = 'es-ES';
            utterance.rate = 0.8;
            utterance.pitch = 1.2;
            window.speechSynthesis.speak(utterance);
        }, delay);
        delay += 1500; // Esperar entre opciones
    });
}

// Cuando tocan un botón de opción
function reproducirOpcion(opcion, boton) {
    if (!('speechSynthesis' in window)) return;
    
    window.speechSynthesis.cancel();
    
    const utterance = new SpeechSynthesisUtterance(opcion.nombre);
    utterance.lang = 'es-ES';
    utterance.rate = 0.8;
    utterance.pitch = 1.2;
    
    utterance.onend = () => {
        // Pequeña pausa y luego verificar
        setTimeout(() => {
            verificarRespuestaAudio(opcion.nombre === banderaRetoActual.nombre, boton, banderaRetoActual.nombre);
        }, 300);
    };
    
    window.speechSynthesis.speak(utterance);
}

function verificarRespuestaAudio(esCorrecta, boton, nombreCorrecto) {
    const resultado = document.getElementById('resultado-reto');
    const botones = document.querySelectorAll('.opcion-audio');
    
    // Deshabilitar todos los botones
    botones.forEach(b => {
        b.disabled = true;
        b.style.opacity = '0.5';
    });
    
    // Habilitar el botón tocado
    boton.disabled = false;
    boton.style.opacity = '1';
    
    if (esCorrecta) {
        puntos += 10;
        document.getElementById('puntos').textContent = puntos;
        boton.classList.add('correcto');
        
        // Determinar mensaje según puntos
        let mensajeTexto = '';
        let mensajeVoz = '';
        let clase = '';
        
        if (puntos < 30) {
            mensajeTexto = '¡BIEN! 👍';
            mensajeVoz = '¡Bien hecho!';
            clase = 'resultado-bien';
        } else if (puntos < 60) {
            mensajeTexto = '¡EXCELENTE! ⭐⭐';
            mensajeVoz = '¡Excelente trabajo!';
            clase = 'resultado-excelente';
        } else {
            mensajeTexto = '¡ÉPICO! 🏆🌟🎉';
            mensajeVoz = '¡Épico! Eres un campeón de las banderas.';
            clase = 'resultado-epico';
        }
        
        resultado.innerHTML = `<span class="${clase}">${mensajeTexto}</span>`;
        
        // Reproducir feedback
        const utterance = new SpeechSynthesisUtterance(`${mensajeVoz} Era ${nombreCorrecto}`);
        utterance.lang = 'es-ES';
        utterance.rate = 0.8;
        utterance.pitch = 1.2;
        window.speechSynthesis.speak(utterance);
        
    } else {
        boton.classList.add('incorrecto');
        resultado.innerHTML = '<span style="color: #ff6b6b; font-size: 1.2em;">❌ Intenta de nuevo</span>';
        
        // Mostrar cuál era la correcta
        botones.forEach(b => {
            if (b.dataset.nombre === nombreCorrecto) {
                b.style.opacity = '1';
                b.style.background = 'linear-gradient(45deg, #11998e, #38ef7d)';
                b.style.transform = 'scale(1.05)';
            }
        });
        
        // Reproducir la correcta
        const utterance = new SpeechSynthesisUtterance(`No era esa. La respuesta correcta es ${nombreCorrecto}`);
        utterance.lang = 'es-ES';
        utterance.rate = 0.8;
        utterance.pitch = 1.2;
        window.speechSynthesis.speak(utterance);
    }
    
    document.getElementById('btn-siguiente').style.display = 'inline-block';
}

// Iniciar
init();