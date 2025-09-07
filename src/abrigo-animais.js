class AbrigoAnimais {
  constructor() {
    this.animaisMap = {
      'rex':  { nome: 'Rex',  especie: 'cão',   brinquedos: ['RATO','BOLA'] },
      'mimi': { nome: 'Mimi', especie: 'gato',  brinquedos: ['BOLA','LASER'] },
      'fofo': { nome: 'Fofo', especie: 'gato',  brinquedos: ['BOLA','RATO','LASER'] },
      'zero': { nome: 'Zero', especie: 'gato',  brinquedos: ['RATO','BOLA'] },
      'bola': { nome: 'Bola', especie: 'cão',   brinquedos: ['CAIXA','NOVELO'] },
      'bebe': { nome: 'Bebe', especie: 'cão',   brinquedos: ['LASER','RATO','BOLA'] },
      'loco': { nome: 'Loco', especie: 'jabuti',brinquedos: ['SKATE','RATO'] }
    };

    this.validToys = new Set();
    Object.values(this.animaisMap).forEach(a => a.brinquedos.forEach(b => this.validToys.add(b)));
  }

  _parseList(str) {
    return str.split(',').map(s => s.trim().toUpperCase()).filter(s => s.length > 0);
  }

  _hasDuplicates(arr) {
    return new Set(arr).size !== arr.length;
  }

  _isSubsequence(favs, toys) {
    let i = 0;
    for (let t of toys) {
      if (favs[i] === t) i++;
      if (i === favs.length) return true;
    }
    return favs.length === 0 ? true : i === favs.length;
  }

  _isSubset(favs, toys) {
    const s = new Set(toys);
    return favs.every(x => s.has(x));
  }

  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
    const toys1 = this._parseList(brinquedosPessoa1);
    const toys2 = this._parseList(brinquedosPessoa2);
    const animalsOrder = this._parseList(ordemAnimais);

    if (this._hasDuplicates(toys1) || this._hasDuplicates(toys2)) return { erro: 'Brinquedo inválido' };
    for (let t of [...toys1, ...toys2]) if (!this.validToys.has(t)) return { erro: 'Brinquedo inválido' };

    const animalsLower = animalsOrder.map(a => a.toLowerCase());
    if (this._hasDuplicates(animalsLower)) return { erro: 'Animal inválido' };
    for (let a of animalsLower) if (!this.animaisMap[a]) return { erro: 'Animal inválido' };

    const resultado = {};
    let count1 = 0;
    let count2 = 0;

    for (let aLower of animalsLower) {
      const animal = this.animaisMap[aLower];
      const name = animal.nome;
      const favs = animal.brinquedos;

      let elegivel1 = false;
      let elegivel2 = false;

      if (aLower === 'loco') {
        elegivel1 = this._isSubset(favs, toys1) && count1 > 0 && count1 < 3;
        elegivel2 = this._isSubset(favs, toys2) && count2 > 0 && count2 < 3;
      } else {
        elegivel1 = this._isSubsequence(favs, toys1) && count1 < 3;
        elegivel2 = this._isSubsequence(favs, toys2) && count2 < 3;
      }

      if (elegivel1 && elegivel2) {
        resultado[name] = 'abrigo';
      } else if (elegivel1) {
        resultado[name] = 'pessoa 1';
        count1++;
      } else if (elegivel2) {
        resultado[name] = 'pessoa 2';
        count2++;
      } else {
        resultado[name] = 'abrigo';
      }
    }

    const lista = Object.keys(resultado)
      .sort((a,b) => a.localeCompare(b))
      .map(nome => `${nome} - ${resultado[nome]}`);

    return { lista };
  }
}

export { AbrigoAnimais as AbrigoAnimais };
