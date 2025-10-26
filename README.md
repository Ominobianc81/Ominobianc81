# Calcolo Flessione Deviata - Travi in Legno Lamellare

## 📋 Descrizione

Applicazione web professionale per il calcolo e la verifica a **flessione deviata** di travi in legno lamellare, conforme alle normative vigenti:

- **NTC2018** - D.M. 17 gennaio 2018 (Norme Tecniche per le Costruzioni)
- **Eurocodice 5** (EN 1995-1-1:2014) - Progettazione delle strutture in legno
- **CNR DT 206 R1/2018** - Istruzioni per la Progettazione delle Strutture di Legno

## 🎯 Caratteristiche

### Funzionalità Principali

- ✅ **Verifica a flessione biassiale** secondo EC5 § 6.2.3
- ✅ **Verifica delle deformazioni** secondo NTC2018 § 4.2.4.2.5
- ✅ **Database completo** delle classi di resistenza del legno lamellare (da GL20h a GL32c)
- ✅ **Calcolo automatico** dei coefficienti k<sub>mod</sub> e k<sub>def</sub>
- ✅ **Interfaccia professionale** e intuitiva
- ✅ **Report dettagliato** con tutte le verifiche
- ✅ **Funzionalità di stampa** per documentazione

### Verifiche Implementate

1. **Flessione Deviata (EC5 eq. 6.11 e 6.12)**
   ```
   σm,y,d / fm,d + km × σm,z,d / fm,d ≤ 1
   km × σm,y,d / fm,d + σm,z,d / fm,d ≤ 1
   ```
   dove km = 0.7 per sezioni rettangolari in legno lamellare

2. **Deformazioni**
   - Freccia istantanea: f ≤ L/300
   - Freccia finale (con viscosità): f ≤ L/250

3. **Combinazione con sforzo normale** (se presente)

## 🚀 Utilizzo

### Apertura dell'Applicazione

1. Aprire il file `index.html` in un browser moderno
2. Non sono richieste installazioni o dipendenze esterne

### Input Richiesti

#### Geometria
- **Base (b)** - larghezza della sezione in mm
- **Altezza (h)** - altezza della sezione in mm
- **Lunghezza (L)** - lunghezza della trave in m

#### Sollecitazioni
- **Momento My** - momento flettente attorno asse y (asse forte) in kNm
- **Momento Mz** - momento flettente attorno asse z (asse debole) in kNm
- **Sforzo Normale N** - sforzo assiale in kN (positivo se trazione)

#### Materiale
- **Classe di resistenza** - da GL20h a GL32c
  - h = omogeneizzato (per usi più impegnativi)
  - c = combinato (per usi standard)

#### Parametri Normativi
- **Classe di servizio** (1, 2 o 3)
  - Classe 1: U% ≤ 12% (interno riscaldato)
  - Classe 2: 12% < U% ≤ 20% (coperto non riscaldato)
  - Classe 3: U% > 20% (esterno)

- **Classe di durata del carico**
  - Permanente
  - Lunga durata
  - Media durata
  - Breve durata
  - Istantanea

- **γM** - Coefficiente parziale del materiale (default 1.45 per NTC2018)
- **kdef** - Coefficiente per deformazioni differite (auto-aggiornato)

### Output Forniti

Il report generato include:

1. **Esito della verifica** - con indicazione chiara di OK/NO
2. **Utilizzo della sezione** - in percentuale
3. **Proprietà geometriche** - Area, moduli di resistenza, momenti d'inerzia
4. **Proprietà del materiale** - Resistenze caratteristiche e di calcolo
5. **Tensioni agenti** - Per ogni componente di sollecitazione
6. **Verifica flessione deviata** - Con entrambe le formule EC5
7. **Verifica deformazioni** - Istantanee e finali
8. **Normative di riferimento** - Con timestamp del calcolo

## 📊 Esempio di Utilizzo

### Caso Tipico: Trave di Copertura

**Input:**
- Sezione: 120 × 300 mm
- Lunghezza: 5.0 m
- Legno: GL24h
- My = 15.0 kNm
- Mz = 3.0 kNm
- Classe servizio 2
- Carico media durata

**Output:**
- Verifica soddisfatta con utilizzo al ~65%
- Deformazioni entro i limiti normativi

## 🔬 Fondamenti Tecnici

### Flessione Deviata

La flessione deviata si verifica quando una trave è sollecitata da momenti flettenti in due direzioni principali. Le tensioni si combinano secondo formule di interazione che tengono conto dell'ortotropia del legno.

### Coefficienti di Sicurezza (NTC2018)

- **kmod**: tiene conto dell'effetto della durata del carico e dell'umidità
- **γM**: coefficiente parziale del materiale (1.45 per legno lamellare incollato)
- **kdef**: per il calcolo delle deformazioni differite dovute alla viscosità

### Proprietà del Legno Lamellare

Il database include tutte le classi secondo EN 14080:
- Resistenze: flessione, trazione, compressione, taglio
- Moduli elastici: E0, E90, G
- Densità caratteristica

## ⚠️ Avvertenze

**IMPORTANTE**: Questa applicazione è uno strumento di supporto al calcolo strutturale. Le verifiche strutturali devono essere eseguite da professionisti abilitati secondo la normativa vigente. L'applicazione non sostituisce il giudizio professionale dell'ingegnere strutturista.

### Responsabilità

- Verificare sempre i risultati con calcoli manuali
- Considerare tutti i casi di carico previsti dalla normativa
- Eseguire verifiche aggiuntive (taglio, instabilità, collegamenti, ecc.)
- Rispettare le prescrizioni costruttive delle norme tecniche

## 📚 Riferimenti Normativi

1. **D.M. 17/01/2018** - Norme Tecniche per le Costruzioni
2. **Circolare 21/01/2019 n.7** - Istruzioni per l'applicazione delle NTC2018
3. **EN 1995-1-1:2014** - Eurocodice 5: Progettazione delle strutture di legno - Parte 1-1: Regole generali
4. **CNR-DT 206 R1/2018** - Istruzioni per la Progettazione, l'Esecuzione ed il Controllo delle Strutture di Legno
5. **EN 14080:2013** - Strutture di legno - Legno lamellare incollato e legno massiccio incollato - Requisiti

## 🛠️ Tecnologie Utilizzate

- **HTML5** - Struttura semantica
- **CSS3** - Design responsive e professionale
- **JavaScript (ES6+)** - Logica di calcolo e gestione UI
- **Architettura OOP** - Classe CalcoloFlessioneDeviata per modularità

## 📄 Licenza

Applicazione sviluppata per scopi professionali e didattici.

## 👨‍💻 Sviluppo

### Struttura File

```
.
├── index.html          # Interfaccia utente
├── styles.css          # Stili e layout
├── script.js           # Logica di calcolo
└── README.md           # Documentazione
```

### Estensioni Future

- [ ] Esportazione PDF automatica
- [ ] Salvataggio calcoli localmente
- [ ] Verifica a taglio
- [ ] Verifica di instabilità laterale
- [ ] Combinazioni di carico multiple
- [ ] Grafici e visualizzazioni 3D
- [ ] Database casi di studio

## 📞 Supporto

Per segnalazioni di bug o richieste di funzionalità, aprire una issue nel repository.

---

**Versione:** 1.0.0
**Data:** Ottobre 2025
**Conformità normativa:** NTC2018, EC5, CNR DT 206
