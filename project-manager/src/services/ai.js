import Anthropic from '@anthropic-ai/sdk';

// IMPORTANTE: In produzione, questa API key dovrebbe essere gestita tramite backend
// Per lo sviluppo, può essere impostata come variabile d'ambiente
const CLAUDE_API_KEY = import.meta.env.VITE_CLAUDE_API_KEY || '';

let anthropic = null;

// Inizializza il client Anthropic solo se la chiave è presente
if (CLAUDE_API_KEY) {
  anthropic = new Anthropic({
    apiKey: CLAUDE_API_KEY,
    dangerouslyAllowBrowser: true // Solo per sviluppo!
  });
}

/**
 * Genera suggerimenti di attività basati sul titolo e descrizione della commessa
 * @param {string} title - Titolo della commessa
 * @param {string} description - Descrizione della commessa
 * @returns {Promise<Array>} Array di attività suggerite con titolo e data di scadenza
 */
export const generateTaskSuggestions = async (title, description) => {
  if (!anthropic) {
    console.warn('Claude API non configurata. Usa VITE_CLAUDE_API_KEY nel file .env');
    // Restituisce task di esempio se l'API non è configurata
    return [
      {
        title: 'Acquisizione documenti preliminari',
        dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        assignee: '',
      },
      {
        title: 'Primo incontro con il cliente',
        dueDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        assignee: '',
      },
      {
        title: 'Verifica normativa applicabile',
        dueDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        assignee: '',
      },
    ];
  }

  try {
    const message = await anthropic.messages.create({
      model: 'claude-3-5-sonnet-20241022',
      max_tokens: 1024,
      messages: [
        {
          role: 'user',
          content: `Sei un assistente per uno studio tecnico di ingegneria strutturale.
Basandoti sul seguente progetto, suggerisci 3-5 attività concrete e specifiche da fare.

Titolo: ${title}
Descrizione: ${description}

Per ogni attività, fornisci:
1. Un titolo chiaro e conciso
2. Una data di scadenza suggerita (in giorni da oggi)

Rispondi SOLO in formato JSON valido con questa struttura:
{
  "tasks": [
    {
      "title": "Titolo attività",
      "daysFromNow": 7
    }
  ]
}

Non aggiungere commenti o spiegazioni, solo il JSON.`
        }
      ]
    });

    const responseText = message.content[0].text;
    const jsonMatch = responseText.match(/\{[\s\S]*\}/);

    if (jsonMatch) {
      const parsed = JSON.parse(jsonMatch[0]);

      // Converti i giorni in date ISO
      return parsed.tasks.map(task => ({
        title: task.title,
        dueDate: new Date(Date.now() + task.daysFromNow * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        assignee: '',
      }));
    }

    throw new Error('Risposta non valida dall\'AI');
  } catch (error) {
    console.error('Errore nella generazione di task:', error);
    throw error;
  }
};

/**
 * Genera un riassunto delle note di una commessa
 * @param {Array} notes - Array di note della commessa
 * @returns {Promise<string>} Riassunto delle note
 */
export const summarizeNotes = async (notes) => {
  if (!anthropic) {
    console.warn('Claude API non configurata. Usa VITE_CLAUDE_API_KEY nel file .env');
    return 'API Claude non configurata. Per utilizzare questa funzionalità, aggiungi la tua API key nel file .env.local';
  }

  if (!notes || notes.length === 0) {
    return 'Nessuna nota disponibile per il riassunto.';
  }

  try {
    const notesText = notes
      .map((note, index) => {
        const date = new Date(note.createdAt).toLocaleDateString('it-IT');
        return `[${date}] ${note.text}`;
      })
      .join('\n\n');

    const message = await anthropic.messages.create({
      model: 'claude-3-5-sonnet-20241022',
      max_tokens: 2048,
      messages: [
        {
          role: 'user',
          content: `Sei un assistente per uno studio tecnico di ingegneria strutturale.
Analizza le seguenti note cronologiche di una commessa e fornisci un riassunto conciso e strutturato.

Il riassunto deve:
- Evidenziare i punti chiave e le decisioni importanti
- Essere organizzato per punti
- Includere date significative
- Essere professionale e tecnico

Note:
${notesText}

Fornisci un riassunto chiaro e ben strutturato in italiano.`
        }
      ]
    });

    return message.content[0].text;
  } catch (error) {
    console.error('Errore nella generazione del riassunto:', error);
    throw error;
  }
};
