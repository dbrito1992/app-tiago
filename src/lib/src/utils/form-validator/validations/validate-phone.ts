const validDDDs = [
  '11', // São Paulo - SP
  '12', // São José dos Campos - SP
  '13', // Santos - SP
  '14', // Bauru - SP
  '15', // Sorocaba - SP
  '16', // Ribeirão Preto - SP
  '17', // São José do Rio Preto - SP
  '18', // Presidente Prudente - SP
  '19', // Campinas - SP
  '21', // Rio de Janeiro - RJ
  '22', // Campos dos Goytacazes - RJ
  '24', // Volta Redonda - RJ
  '27', // Vitória - ES
  '28', // Cachoeiro de Itapemirim - ES
  '31', // Belo Horizonte - MG
  '32', // Juiz de Fora - MG
  '33', // Governador Valadares - MG
  '34', // Uberlândia - MG
  '35', // Poços de Caldas - MG
  '37', // Divinópolis - MG
  '38', // Montes Claros - MG
  '41', // Curitiba - PR
  '42', // Ponta Grossa - PR
  '43', // Londrina - PR
  '44', // Maringá - PR
  '45', // Foz do Iguaçu - PR
  '46', // Francisco Beltrão - PR
  '47', // Joinville - SC
  '48', // Florianópolis - SC
  '49', // Chapecó - SC
  '51', // Porto Alegre - RS
  '53', // Pelotas - RS
  '54', // Caxias do Sul - RS
  '55', // Santa Maria - RS
  '61', // Brasília - DF
  '62', // Goiânia - GO
  '63', // Palmas - TO
  '64', // Rio Verde - GO
  '65', // Cuiabá - MT
  '66', // Rondonópolis - MT
  '67', // Campo Grande - MS
  '68', // Rio Branco - AC
  '69', // Porto Velho - RO
  '71', // Salvador - BA
  '73', // Ilhéus - BA
  '74', // Juazeiro - BA
  '75', // Feira de Santana - BA
  '77', // Barreiras - BA
  '79', // Aracaju - SE
  '81', // Recife - PE
  '82', // Maceió - AL
  '83', // João Pessoa - PB
  '84', // Natal - RN
  '85', // Fortaleza - CE
  '86', // Teresina - PI
  '87', // Petrolina - PE
  '88', // Juazeiro do Norte - CE
  '89', // Picos - PI
  '91', // Belém - PA
  '92', // Manaus - AM
  '93', // Santarém - PA
  '94', // Marabá - PA
  '95', // Boa Vista - RR
  '96', // Macapá - AP
  '97', // Coari - AM
  '98', // São Luís - MA
  '99', // Imperatriz - MA
]

export function validatePhone({ phoneNumber, fixedPhone }: { phoneNumber: string | undefined, fixedPhone?: boolean }): boolean {
  console.log('[validatePhone] Input:', { phoneNumber, fixedPhone });
  
  if (!phoneNumber) {
    console.log('[validatePhone] INVALID: phoneNumber is empty');
    return false
  }

  const removeSymbols = phoneNumber.replace(/[^0-9]/g, '')
  const ddd = removeSymbols.substring(0, 2);
  const isDDDValid = validDDDs.includes(ddd);
  
  console.log('[validatePhone] Parsed:', {
    original: phoneNumber,
    onlyDigits: removeSymbols,
    length: removeSymbols.length,
    ddd,
    isDDDValid,
    fixedPhone,
  });

  if (!isDDDValid) {
    console.log('[validatePhone] INVALID: DDD não válido:', ddd);
    return false
  }

  if(fixedPhone) {
    const isValid = (removeSymbols.length === 10 || removeSymbols.length === 11);
    console.log('[validatePhone] fixedPhone mode - length must be 10 or 11, got:', removeSymbols.length, '- VALID:', isValid);
    return isValid;
  }
  
  const isValid = removeSymbols.length === 11;
  console.log('[validatePhone] mobile mode - length must be 11, got:', removeSymbols.length, '- VALID:', isValid);
  return isValid;
}

