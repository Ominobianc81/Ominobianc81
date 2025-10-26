// ============================================================================
// CALCOLO FLESSIONE DEVIATA TRAVI IN LEGNO LAMELLARE
// Conforme a: NTC2018, Eurocodice 5 (EN 1995-1-1), CNR DT 206
// ============================================================================

// Database proprietà legno lamellare secondo EN 14080 e EC5
const PROPRIETA_LEGNO = {
    'GL20h': { fm_k: 20, ft_0_k: 16, ft_90_k: 0.4, fc_0_k: 20, fc_90_k: 2.5, fv_k: 2.5, E_0_mean: 8400, E_0_05: 7000, E_90_mean: 280, G_mean: 520, rho_k: 340 },
    'GL20c': { fm_k: 20, ft_0_k: 16, ft_90_k: 0.4, fc_0_k: 20, fc_90_k: 2.5, fv_k: 2.5, E_0_mean: 8000, E_0_05: 6700, E_90_mean: 270, G_mean: 500, rho_k: 340 },
    'GL22h': { fm_k: 22, ft_0_k: 17.6, ft_90_k: 0.4, fc_0_k: 22, fc_90_k: 2.5, fv_k: 2.5, E_0_mean: 10200, E_0_05: 8500, E_90_mean: 340, G_mean: 630, rho_k: 350 },
    'GL22c': { fm_k: 22, ft_0_k: 17.6, ft_90_k: 0.4, fc_0_k: 22, fc_90_k: 2.5, fv_k: 2.5, E_0_mean: 9400, E_0_05: 7900, E_90_mean: 310, G_mean: 590, rho_k: 350 },
    'GL24h': { fm_k: 24, ft_0_k: 19.2, ft_90_k: 0.4, fc_0_k: 24, fc_90_k: 2.5, fv_k: 2.7, E_0_mean: 11500, E_0_05: 9600, E_90_mean: 390, G_mean: 720, rho_k: 380 },
    'GL24c': { fm_k: 24, ft_0_k: 19.2, ft_90_k: 0.4, fc_0_k: 21, fc_90_k: 2.5, fv_k: 2.2, E_0_mean: 11000, E_0_05: 9200, E_90_mean: 370, G_mean: 690, rho_k: 350 },
    'GL26h': { fm_k: 26, ft_0_k: 20.8, ft_90_k: 0.4, fc_0_k: 26, fc_90_k: 2.5, fv_k: 2.7, E_0_mean: 12100, E_0_05: 10100, E_90_mean: 400, G_mean: 750, rho_k: 390 },
    'GL26c': { fm_k: 26, ft_0_k: 20.8, ft_90_k: 0.4, fc_0_k: 23.5, fc_90_k: 2.5, fv_k: 2.2, E_0_mean: 11500, E_0_05: 9600, E_90_mean: 380, G_mean: 720, rho_k: 360 },
    'GL28h': { fm_k: 28, ft_0_k: 22.4, ft_90_k: 0.4, fc_0_k: 28, fc_90_k: 2.5, fv_k: 2.7, E_0_mean: 12600, E_0_05: 10500, E_90_mean: 420, G_mean: 780, rho_k: 410 },
    'GL28c': { fm_k: 28, ft_0_k: 22.4, ft_90_k: 0.4, fc_0_k: 26.5, fc_90_k: 2.5, fv_k: 2.2, E_0_mean: 12000, E_0_05: 10000, E_90_mean: 400, G_mean: 750, rho_k: 370 },
    'GL30h': { fm_k: 30, ft_0_k: 24, ft_90_k: 0.4, fc_0_k: 30, fc_90_k: 2.5, fv_k: 2.7, E_0_mean: 13700, E_0_05: 11500, E_90_mean: 460, G_mean: 850, rho_k: 430 },
    'GL30c': { fm_k: 30, ft_0_k: 24, ft_90_k: 0.4, fc_0_k: 28.5, fc_90_k: 2.5, fv_k: 2.2, E_0_mean: 13000, E_0_05: 10800, E_90_mean: 430, G_mean: 810, rho_k: 390 },
    'GL32h': { fm_k: 32, ft_0_k: 25.6, ft_90_k: 0.4, fc_0_k: 32, fc_90_k: 2.5, fv_k: 2.7, E_0_mean: 14200, E_0_05: 11900, E_90_mean: 470, G_mean: 880, rho_k: 440 },
    'GL32c': { fm_k: 32, ft_0_k: 25.6, ft_90_k: 0.4, fc_0_k: 30.5, fc_90_k: 2.5, fv_k: 2.2, E_0_mean: 13500, E_0_05: 11300, E_90_mean: 450, G_mean: 840, rho_k: 410 }
};

// Coefficienti kmod secondo Tabella 4.4.IV NTC2018 / EC5
const K_MOD = {
    'permanente': { '1': 0.60, '2': 0.60, '3': 0.50 },
    'lunga_durata': { '1': 0.70, '2': 0.70, '3': 0.55 },
    'media_durata': { '1': 0.80, '2': 0.80, '3': 0.65 },
    'breve_durata': { '1': 0.90, '2': 0.90, '3': 0.70 },
    'istantanea': { '1': 1.10, '2': 1.10, '3': 0.90 }
};

// Coefficienti kdef per deformazioni differite
const K_DEF = {
    '1': 0.60,
    '2': 0.80,
    '3': 2.00
};

// ============================================================================
// CLASSE PRINCIPALE PER IL CALCOLO
// ============================================================================
class CalcoloFlessioneDeviata {
    constructor(input) {
        this.input = input;
        this.results = {};
    }

    // Esegue tutti i calcoli
    eseguiVerifica() {
        this.calcolaProprietaGeometriche();
        this.calcolaResistenzeProgetto();
        this.calcolaTensioni();
        this.verificaFlessione();
        this.verificaDeformazioni();
        this.generaReport();
        return this.results;
    }

    // Calcola proprietà geometriche della sezione
    calcolaProprietaGeometriche() {
        const b = this.input.base / 1000; // Conversione in metri
        const h = this.input.altezza / 1000;

        const A = b * h; // Area in m²
        const Iy = (b * Math.pow(h, 3)) / 12; // Momento d'inerzia asse y (m⁴)
        const Iz = (h * Math.pow(b, 3)) / 12; // Momento d'inerzia asse z (m⁴)
        const Wy = (b * Math.pow(h, 2)) / 6; // Modulo di resistenza asse y (m³)
        const Wz = (h * Math.pow(b, 2)) / 6; // Modulo di resistenza asse z (m³)

        this.results.geometria = {
            b: b,
            h: h,
            A: A,
            Iy: Iy,
            Iz: Iz,
            Wy: Wy,
            Wz: Wz,
            Wy_cm3: Wy * 1e6, // in cm³
            Wz_cm3: Wz * 1e6  // in cm³
        };
    }

    // Calcola le resistenze di progetto secondo NTC2018/EC5
    calcolaResistenzeProgetto() {
        const classe = this.input.classeResistenza;
        const proprieta = PROPRIETA_LEGNO[classe];

        const classeServizio = this.input.classeServizio;
        const classeDurata = this.input.classeDurata;

        const kmod = K_MOD[classeDurata][classeServizio];
        const gammaM = this.input.gammaM;

        // Resistenze caratteristiche (N/mm²)
        const fm_k = proprieta.fm_k;
        const ft_0_k = proprieta.ft_0_k;
        const fc_0_k = proprieta.fc_0_k;
        const fv_k = proprieta.fv_k;

        // Resistenze di calcolo (N/mm²)
        // fd = kmod × fk / γM
        const fm_d = (kmod * fm_k) / gammaM;
        const ft_0_d = (kmod * ft_0_k) / gammaM;
        const fc_0_d = (kmod * fc_0_k) / gammaM;
        const fv_d = (kmod * fv_k) / gammaM;

        // Moduli elastici
        const E_0_mean = proprieta.E_0_mean; // N/mm²
        const E_90_mean = proprieta.E_90_mean;
        const G_mean = proprieta.G_mean;

        this.results.materiale = {
            classe: classe,
            kmod: kmod,
            gammaM: gammaM,
            fm_k: fm_k,
            fm_d: fm_d,
            ft_0_k: ft_0_k,
            ft_0_d: ft_0_d,
            fc_0_k: fc_0_k,
            fc_0_d: fc_0_d,
            fv_k: fv_k,
            fv_d: fv_d,
            E_0_mean: E_0_mean,
            E_90_mean: E_90_mean,
            G_mean: G_mean,
            rho_k: proprieta.rho_k
        };
    }

    // Calcola le tensioni agenti
    calcolaTensioni() {
        const My = this.input.My; // kNm
        const Mz = this.input.Mz; // kNm
        const N = this.input.N; // kN
        const A = this.results.geometria.A; // m²
        const Wy = this.results.geometria.Wy; // m³
        const Wz = this.results.geometria.Wz; // m³

        // Conversione momenti in Nm
        const My_Nm = My * 1000;
        const Mz_Nm = Mz * 1000;
        const N_N = N * 1000;

        // Tensioni normali (N/m² = Pa, poi convertite in N/mm²)
        const sigma_N = N_N / A; // Pa
        const sigma_my = My_Nm / Wy; // Pa (tensione da flessione attorno asse y)
        const sigma_mz = Mz_Nm / Wz; // Pa (tensione da flessione attorno asse z)

        // Conversione in N/mm² (MPa)
        const sigma_N_MPa = sigma_N / 1e6;
        const sigma_my_MPa = sigma_my / 1e6;
        const sigma_mz_MPa = sigma_mz / 1e6;

        // Tensione totale massima
        const sigma_tot_MPa = Math.abs(sigma_N_MPa) + Math.abs(sigma_my_MPa) + Math.abs(sigma_mz_MPa);

        this.results.tensioni = {
            My_kNm: My,
            Mz_kNm: Mz,
            N_kN: N,
            sigma_N: sigma_N_MPa,
            sigma_my: sigma_my_MPa,
            sigma_mz: sigma_mz_MPa,
            sigma_tot: sigma_tot_MPa
        };
    }

    // Verifica a flessione deviata secondo EC5 § 6.2.3
    verificaFlessione() {
        const sigma_my = Math.abs(this.results.tensioni.sigma_my);
        const sigma_mz = Math.abs(this.results.tensioni.sigma_mz);
        const sigma_N = this.results.tensioni.sigma_N;

        const fm_d = this.results.materiale.fm_d;
        const ft_0_d = this.results.materiale.ft_0_d;
        const fc_0_d = this.results.materiale.fc_0_d;

        // Coefficiente di interazione km per sezioni rettangolari
        // Secondo EC5 § 6.2.3, km = 0.7 per legno lamellare
        const km = 0.7;

        // Verifica flessione biassiale senza sforzo normale
        // (σm,y,d / fm,d) + km × (σm,z,d / fm,d) ≤ 1  [EC5 eq. 6.11]
        // km × (σm,y,d / fm,d) + (σm,z,d / fm,d) ≤ 1  [EC5 eq. 6.12]

        const ratio_my = sigma_my / fm_d;
        const ratio_mz = sigma_mz / fm_d;

        // Equazione 6.11
        const verifica_1 = ratio_my + km * ratio_mz;
        // Equazione 6.12
        const verifica_2 = km * ratio_my + ratio_mz;

        // Prendo il valore massimo tra le due verifiche
        const utilizzo = Math.max(verifica_1, verifica_2);
        const verificata = utilizzo <= 1.0;

        // Se c'è sforzo normale, verifica combinata
        let verifica_combinata = null;
        if (Math.abs(sigma_N) > 0.01) {
            if (sigma_N > 0) {
                // Trazione
                const ratio_N = sigma_N / ft_0_d;
                verifica_combinata = ratio_N + ratio_my + km * ratio_mz;
            } else {
                // Compressione
                const ratio_N = Math.abs(sigma_N) / fc_0_d;
                verifica_combinata = ratio_N + ratio_my + km * ratio_mz;
            }
        }

        this.results.verifica = {
            km: km,
            ratio_my: ratio_my,
            ratio_mz: ratio_mz,
            verifica_1: verifica_1,
            verifica_2: verifica_2,
            utilizzo: utilizzo,
            utilizzo_percentuale: (utilizzo * 100).toFixed(1),
            verificata: verificata,
            margine: ((1 - utilizzo) * 100).toFixed(1),
            verifica_combinata: verifica_combinata
        };
    }

    // Verifica delle deformazioni
    verificaDeformazioni() {
        const L = this.input.lunghezza * 1000; // Conversione in mm
        const My = this.input.My * 1e6; // Conversione in Nmm
        const Mz = this.input.Mz * 1e6; // Conversione in Nmm
        const E_0_mean = this.results.materiale.E_0_mean; // N/mm²
        const E_90_mean = this.results.materiale.E_90_mean; // N/mm²
        const Iy = this.results.geometria.Iy * 1e12; // Conversione in mm⁴
        const Iz = this.results.geometria.Iz * 1e12; // Conversione in mm⁴
        const kdef = this.input.kdef;

        // Freccia elastica istantanea (per trave semplicemente appoggiata con carico uniformemente distribuito)
        // Semplificazione: f = (5 × M × L²) / (48 × E × I) per carico uniforme
        // Approssimazione per momento massimo
        const f_inst_y = (My * Math.pow(L, 2)) / (8 * E_0_mean * Iy); // mm
        const f_inst_z = (Mz * Math.pow(L, 2)) / (8 * E_90_mean * Iz); // mm

        // Freccia totale considerando deformazioni differite
        const f_fin_y = f_inst_y * (1 + kdef); // mm
        const f_fin_z = f_inst_z * (1 + kdef); // mm

        // Freccia risultante
        const f_inst_tot = Math.sqrt(Math.pow(f_inst_y, 2) + Math.pow(f_inst_z, 2));
        const f_fin_tot = Math.sqrt(Math.pow(f_fin_y, 2) + Math.pow(f_fin_z, 2));

        // Limiti secondo NTC2018 § 4.2.4.2.5
        // Per elementi portanti: L/300 (istantanea), L/250 (finale)
        const limite_inst = L / 300;
        const limite_fin = L / 250;

        const verifica_inst = f_inst_tot <= limite_inst;
        const verifica_fin = f_fin_tot <= limite_fin;

        this.results.deformazioni = {
            L_mm: L,
            f_inst_y: f_inst_y,
            f_inst_z: f_inst_z,
            f_inst_tot: f_inst_tot,
            f_fin_y: f_fin_y,
            f_fin_z: f_fin_z,
            f_fin_tot: f_fin_tot,
            limite_inst: limite_inst,
            limite_fin: limite_fin,
            verifica_inst: verifica_inst,
            verifica_fin: verifica_fin,
            rapporto_inst: `L/${Math.round(L / f_inst_tot)}`,
            rapporto_fin: `L/${Math.round(L / f_fin_tot)}`
        };
    }

    // Genera report completo
    generaReport() {
        this.results.normative = {
            ntc2018: "D.M. 17 gennaio 2018 - Norme Tecniche per le Costruzioni",
            ec5: "EN 1995-1-1:2014 - Eurocodice 5: Progettazione delle strutture in legno",
            cnr_dt: "CNR-DT 206 R1/2018 - Istruzioni per la Progettazione l'Esecuzione ed il Controllo delle Strutture di Legno"
        };

        this.results.timestamp = new Date().toLocaleString('it-IT');
    }
}

// ============================================================================
// GESTIONE INTERFACCIA UTENTE
// ============================================================================

document.addEventListener('DOMContentLoaded', function() {
    // Elementi del DOM
    const btnCalcola = document.getElementById('btnCalcola');
    const btnReset = document.getElementById('btnReset');
    const btnStampa = document.getElementById('btnStampa');
    const btnEsporta = document.getElementById('btnEsporta');
    const resultsSection = document.getElementById('resultsSection');
    const resultsContent = document.getElementById('resultsContent');

    // Aggiorna kdef quando cambia classe di servizio
    const classeServizioSelect = document.getElementById('classeServizio');
    const kdefInput = document.getElementById('kdef');

    classeServizioSelect.addEventListener('change', function() {
        kdefInput.value = K_DEF[this.value];
    });

    // Event listener per il pulsante Calcola
    btnCalcola.addEventListener('click', eseguiCalcolo);

    // Event listener per il pulsante Reset
    btnReset.addEventListener('click', function() {
        if (confirm('Vuoi resettare tutti i dati inseriti?')) {
            location.reload();
        }
    });

    // Event listener per il pulsante Stampa
    btnStampa.addEventListener('click', function() {
        window.print();
    });

    // Event listener per il pulsante Esporta
    btnEsporta.addEventListener('click', function() {
        alert('Funzionalità di esportazione PDF in sviluppo.\nPer ora puoi utilizzare la funzione Stampa e salvare come PDF.');
    });

    // Funzione principale di calcolo
    function eseguiCalcolo() {
        // Raccolta input
        const input = {
            base: parseFloat(document.getElementById('base').value),
            altezza: parseFloat(document.getElementById('altezza').value),
            lunghezza: parseFloat(document.getElementById('lunghezza').value),
            My: parseFloat(document.getElementById('My').value),
            Mz: parseFloat(document.getElementById('Mz').value),
            N: parseFloat(document.getElementById('N').value),
            classeResistenza: document.getElementById('classeResistenza').value,
            classeServizio: document.getElementById('classeServizio').value,
            classeDurata: document.getElementById('classeDurata').value,
            gammaM: parseFloat(document.getElementById('gammaM').value),
            kdef: parseFloat(document.getElementById('kdef').value)
        };

        // Validazione input
        if (!validaInput(input)) {
            return;
        }

        // Esegui calcolo
        const calcolo = new CalcoloFlessioneDeviata(input);
        const risultati = calcolo.eseguiVerifica();

        // Mostra risultati
        mostraRisultati(risultati);

        // Scroll ai risultati
        resultsSection.scrollIntoView({ behavior: 'smooth' });
    }

    // Validazione input
    function validaInput(input) {
        if (input.base <= 0 || input.altezza <= 0 || input.lunghezza <= 0) {
            alert('Le dimensioni geometriche devono essere positive!');
            return false;
        }
        if (input.gammaM < 1.0) {
            alert('Il coefficiente γM deve essere almeno 1.0!');
            return false;
        }
        if (input.My === 0 && input.Mz === 0) {
            alert('Almeno uno dei momenti flettenti deve essere diverso da zero!');
            return false;
        }
        return true;
    }

    // Mostra risultati
    function mostraRisultati(r) {
        let html = '';

        // Riepilogo verifica
        const verificata = r.verifica.verificata;
        html += `
            <div class="verification-summary ${verificata ? 'verified' : 'not-verified'}">
                <h3>
                    ${verificata ? '✅ VERIFICA SODDISFATTA' : '❌ VERIFICA NON SODDISFATTA'}
                </h3>
                <p style="font-size: 1.2em; margin: 10px 0;">
                    <strong>Utilizzo della sezione:</strong>
                    <span class="result-value">${r.verifica.utilizzo_percentuale}%</span>
                    ${verificata ?
                        ` (Margine: ${r.verifica.margine}%)` :
                        ` (Superamento: ${(parseFloat(r.verifica.utilizzo_percentuale) - 100).toFixed(1)}%)`
                    }
                </p>
                <p>Rapporto di verifica: <strong>${r.verifica.utilizzo.toFixed(3)}</strong> ${verificata ? '≤' : '>'} 1.000</p>
            </div>
        `;

        // Dati di input
        html += `
            <div class="result-box">
                <h3>📐 Dati di Input</h3>
                <table class="result-table">
                    <tr>
                        <th>Parametro</th>
                        <th>Valore</th>
                        <th>Unità</th>
                    </tr>
                    <tr>
                        <td>Sezione trasversale</td>
                        <td>${r.geometria.b * 1000} × ${r.geometria.h * 1000}</td>
                        <td>mm</td>
                    </tr>
                    <tr>
                        <td>Lunghezza trave</td>
                        <td>${(r.geometria.b > 0 ? document.getElementById('lunghezza').value : 0)}</td>
                        <td>m</td>
                    </tr>
                    <tr>
                        <td>Momento My (asse forte)</td>
                        <td>${r.tensioni.My_kNm.toFixed(2)}</td>
                        <td>kNm</td>
                    </tr>
                    <tr>
                        <td>Momento Mz (asse debole)</td>
                        <td>${r.tensioni.Mz_kNm.toFixed(2)}</td>
                        <td>kNm</td>
                    </tr>
                    <tr>
                        <td>Sforzo normale N</td>
                        <td>${r.tensioni.N_kN.toFixed(2)}</td>
                        <td>kN</td>
                    </tr>
                    <tr>
                        <td>Classe di resistenza</td>
                        <td colspan="2"><strong>${r.materiale.classe}</strong></td>
                    </tr>
                </table>
            </div>
        `;

        // Proprietà geometriche
        html += `
            <div class="result-box">
                <h3>📏 Proprietà Geometriche</h3>
                <table class="result-table">
                    <tr>
                        <th>Proprietà</th>
                        <th>Simbolo</th>
                        <th>Valore</th>
                        <th>Unità</th>
                    </tr>
                    <tr>
                        <td>Area sezione</td>
                        <td>A</td>
                        <td>${(r.geometria.A * 1e4).toFixed(2)}</td>
                        <td>cm²</td>
                    </tr>
                    <tr>
                        <td>Modulo di resistenza asse y</td>
                        <td>W<sub>y</sub></td>
                        <td>${r.geometria.Wy_cm3.toFixed(2)}</td>
                        <td>cm³</td>
                    </tr>
                    <tr>
                        <td>Modulo di resistenza asse z</td>
                        <td>W<sub>z</sub></td>
                        <td>${r.geometria.Wz_cm3.toFixed(2)}</td>
                        <td>cm³</td>
                    </tr>
                    <tr>
                        <td>Momento d'inerzia asse y</td>
                        <td>I<sub>y</sub></td>
                        <td>${(r.geometria.Iy * 1e8).toFixed(2)}</td>
                        <td>cm⁴</td>
                    </tr>
                    <tr>
                        <td>Momento d'inerzia asse z</td>
                        <td>I<sub>z</sub></td>
                        <td>${(r.geometria.Iz * 1e8).toFixed(2)}</td>
                        <td>cm⁴</td>
                    </tr>
                </table>
            </div>
        `;

        // Proprietà del materiale
        html += `
            <div class="result-box">
                <h3>🌲 Proprietà del Materiale ${r.materiale.classe}</h3>
                <table class="result-table">
                    <tr>
                        <th>Resistenza</th>
                        <th>Caratteristica f<sub>k</sub></th>
                        <th>Di calcolo f<sub>d</sub></th>
                        <th>Unità</th>
                    </tr>
                    <tr>
                        <td>Flessione</td>
                        <td>${r.materiale.fm_k.toFixed(1)}</td>
                        <td><strong>${r.materiale.fm_d.toFixed(2)}</strong></td>
                        <td>N/mm²</td>
                    </tr>
                    <tr>
                        <td>Trazione parallela</td>
                        <td>${r.materiale.ft_0_k.toFixed(1)}</td>
                        <td>${r.materiale.ft_0_d.toFixed(2)}</td>
                        <td>N/mm²</td>
                    </tr>
                    <tr>
                        <td>Compressione parallela</td>
                        <td>${r.materiale.fc_0_k.toFixed(1)}</td>
                        <td>${r.materiale.fc_0_d.toFixed(2)}</td>
                        <td>N/mm²</td>
                    </tr>
                </table>
                <p style="margin-top: 15px;">
                    <strong>Coefficienti:</strong>
                    k<sub>mod</sub> = ${r.materiale.kmod.toFixed(2)},
                    γ<sub>M</sub> = ${r.materiale.gammaM.toFixed(2)}<br>
                    <strong>Modulo elastico:</strong>
                    E<sub>0,mean</sub> = ${r.materiale.E_0_mean} N/mm²
                </p>
                <div class="formula-display">
                    f<sub>d</sub> = k<sub>mod</sub> × f<sub>k</sub> / γ<sub>M</sub> =
                    ${r.materiale.kmod.toFixed(2)} × ${r.materiale.fm_k} / ${r.materiale.gammaM.toFixed(2)} =
                    ${r.materiale.fm_d.toFixed(2)} N/mm²
                </div>
            </div>
        `;

        // Tensioni
        html += `
            <div class="result-box">
                <h3>⚡ Tensioni Agenti</h3>
                <table class="result-table">
                    <tr>
                        <th>Tensione</th>
                        <th>Simbolo</th>
                        <th>Valore</th>
                        <th>Unità</th>
                    </tr>
                    <tr>
                        <td>Tensione da M<sub>y</sub></td>
                        <td>σ<sub>m,y,d</sub></td>
                        <td><strong>${r.tensioni.sigma_my.toFixed(2)}</strong></td>
                        <td>N/mm²</td>
                    </tr>
                    <tr>
                        <td>Tensione da M<sub>z</sub></td>
                        <td>σ<sub>m,z,d</sub></td>
                        <td><strong>${r.tensioni.sigma_mz.toFixed(2)}</strong></td>
                        <td>N/mm²</td>
                    </tr>
                    ${Math.abs(r.tensioni.sigma_N) > 0.01 ? `
                    <tr>
                        <td>Tensione da N</td>
                        <td>σ<sub>N,d</sub></td>
                        <td><strong>${r.tensioni.sigma_N.toFixed(2)}</strong></td>
                        <td>N/mm²</td>
                    </tr>
                    ` : ''}
                </table>
                <div class="formula-display">
                    σ<sub>m,y,d</sub> = M<sub>y</sub> / W<sub>y</sub> =
                    ${r.tensioni.My_kNm} kNm / ${r.geometria.Wy_cm3.toFixed(0)} cm³ =
                    ${r.tensioni.sigma_my.toFixed(2)} N/mm²
                </div>
                <div class="formula-display">
                    σ<sub>m,z,d</sub> = M<sub>z</sub> / W<sub>z</sub> =
                    ${r.tensioni.Mz_kNm} kNm / ${r.geometria.Wz_cm3.toFixed(0)} cm³ =
                    ${r.tensioni.sigma_mz.toFixed(2)} N/mm²
                </div>
            </div>
        `;

        // Verifica a flessione deviata
        html += `
            <div class="result-box">
                <h3>✓ Verifica a Flessione Deviata (EC5 § 6.2.3)</h3>
                <p><strong>Coefficiente di interazione:</strong> k<sub>m</sub> = ${r.verifica.km} (sezione rettangolare)</p>

                <table class="result-table">
                    <tr>
                        <th>Formula di verifica</th>
                        <th>Calcolo</th>
                        <th>Risultato</th>
                        <th>Esito</th>
                    </tr>
                    <tr>
                        <td>σ<sub>m,y,d</sub> / f<sub>m,d</sub> + k<sub>m</sub> × σ<sub>m,z,d</sub> / f<sub>m,d</sub> ≤ 1</td>
                        <td>${r.verifica.ratio_my.toFixed(3)} + ${r.verifica.km} × ${r.verifica.ratio_mz.toFixed(3)}</td>
                        <td><strong>${r.verifica.verifica_1.toFixed(3)}</strong></td>
                        <td><span class="badge ${r.verifica.verifica_1 <= 1 ? 'badge-success' : 'badge-danger'}">
                            ${r.verifica.verifica_1 <= 1 ? 'OK' : 'NO'}
                        </span></td>
                    </tr>
                    <tr>
                        <td>k<sub>m</sub> × σ<sub>m,y,d</sub> / f<sub>m,d</sub> + σ<sub>m,z,d</sub> / f<sub>m,d</sub> ≤ 1</td>
                        <td>${r.verifica.km} × ${r.verifica.ratio_my.toFixed(3)} + ${r.verifica.ratio_mz.toFixed(3)}</td>
                        <td><strong>${r.verifica.verifica_2.toFixed(3)}</strong></td>
                        <td><span class="badge ${r.verifica.verifica_2 <= 1 ? 'badge-success' : 'badge-danger'}">
                            ${r.verifica.verifica_2 <= 1 ? 'OK' : 'NO'}
                        </span></td>
                    </tr>
                </table>

                <div class="formula-display">
                    Verifica governante: max(${r.verifica.verifica_1.toFixed(3)}, ${r.verifica.verifica_2.toFixed(3)}) =
                    <strong>${r.verifica.utilizzo.toFixed(3)}</strong>
                    ${r.verifica.verificata ? '≤' : '>'} 1.000
                </div>

                <p style="margin-top: 15px; font-size: 1.1em;">
                    <strong>Utilizzo sezione:</strong>
                    <span class="badge ${r.verifica.verificata ? 'badge-success' : 'badge-danger'}">
                        ${r.verifica.utilizzo_percentuale}%
                    </span>
                </p>
            </div>
        `;

        // Verifica deformazioni
        html += `
            <div class="result-box">
                <h3>📐 Verifica delle Deformazioni (NTC2018 § 4.2.4.2.5)</h3>
                <table class="result-table">
                    <tr>
                        <th>Deformazione</th>
                        <th>Valore calcolato</th>
                        <th>Limite normativo</th>
                        <th>Rapporto</th>
                        <th>Esito</th>
                    </tr>
                    <tr>
                        <td>Freccia istantanea</td>
                        <td>${r.deformazioni.f_inst_tot.toFixed(2)} mm</td>
                        <td>${r.deformazioni.limite_inst.toFixed(2)} mm (L/300)</td>
                        <td>${r.deformazioni.rapporto_inst}</td>
                        <td><span class="badge ${r.deformazioni.verifica_inst ? 'badge-success' : 'badge-danger'}">
                            ${r.deformazioni.verifica_inst ? 'OK' : 'NO'}
                        </span></td>
                    </tr>
                    <tr>
                        <td>Freccia finale (con viscosità)</td>
                        <td>${r.deformazioni.f_fin_tot.toFixed(2)} mm</td>
                        <td>${r.deformazioni.limite_fin.toFixed(2)} mm (L/250)</td>
                        <td>${r.deformazioni.rapporto_fin}</td>
                        <td><span class="badge ${r.deformazioni.verifica_fin ? 'badge-success' : 'badge-danger'}">
                            ${r.deformazioni.verifica_fin ? 'OK' : 'NO'}
                        </span></td>
                    </tr>
                </table>
                <p style="margin-top: 10px;">
                    <small>
                        Componenti: f<sub>y</sub> = ${r.deformazioni.f_fin_y.toFixed(2)} mm,
                        f<sub>z</sub> = ${r.deformazioni.f_fin_z.toFixed(2)} mm
                        (con k<sub>def</sub> = ${document.getElementById('kdef').value})
                    </small>
                </p>
            </div>
        `;

        // Normative di riferimento
        html += `
            <div class="result-box">
                <h3>📚 Normative di Riferimento</h3>
                <ul style="line-height: 1.8;">
                    <li><strong>NTC2018:</strong> ${r.normative.ntc2018}</li>
                    <li><strong>EC5:</strong> ${r.normative.ec5}</li>
                    <li><strong>CNR DT:</strong> ${r.normative.cnr_dt}</li>
                </ul>
                <p style="margin-top: 15px; font-style: italic;">
                    Calcolo eseguito il: ${r.timestamp}
                </p>
            </div>
        `;

        resultsContent.innerHTML = html;
        resultsSection.style.display = 'block';
    }
});
