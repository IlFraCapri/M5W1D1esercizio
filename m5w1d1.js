// 1. Cos’è ReactJS?
     // ReactJS è una libreria JavaScript open-source sviluppata da Facebook per la creazione di interfacce utente. È utilizzata principalmente per costruire applicazioni web a pagina singola e consente agli sviluppatori di creare componenti.

// 2. ReactJS è un framework, non una libreria.
     //Falso, ReactJS è una libreria.

// 3. Il file package.json contiene…
      // – Informazioni non essenziali, può essere tranquillamente eliminato
      // – Solamente il nome e la versione dell’applicazione
      // X Molte informazioni utili, come ad esempio l’elenco di tutte le dipendenze richieste dall’applicazione
      // – Il primo componente React caricato all’avvio

// 4. create-react-app è l’unico modo possibile per creare un’applicazione React.
     //Falso, create-react-app è uno strumento che semplifica la creazione di un'applicazione React.

// 5. Qual è il comando da lanciare nel terminale per creare una nuova create-react-app con nome “test”?
      // X npx create-react-app test
      // – npm create-react-app test
      // – npx create-react-app-test
      // – npx create-new-react-app test 

// 6. Cos’è un componente React?
     // – Una libreria che è necessario importare dentro l’applicazione
     // – Una pagina ben specifica all’interno dell’applicazione
     // X Un blocco di logica/contenuto riutilizzabile all’interno dell’applicazione
     // – Una landing page per l’applicazione

 // 7. Un componente React può venire creato in tre modi: come funzione, classe o interfaccia.
        //Falso, un componente React può essere creato come funzione o classe.

// 8. Le props sono frammenti di informazione assegnati all’invocazione di un componente React, utili al fine di rendere il componente dinamico e più riutilizzabile.
        //Vero, le props sono utilizzate per passare dati ai componenti React.       

// 9. Le props possono essere passate solamente da un componente genitore ad un componente figlio, non è possibile fare il contrario 
        //Vero, le props sono unidirezionali e vengono passate dal componente genitore al componente figlio.

// 10. Da dove possono venire recuperate le props all’interno di un componente React creato come classe?
     // – Sono proprietà contenute in un oggetto accessibile attraverso i parametri della funzione
     // X Possono essere recuperate all’interno dello oggetto ‘this’, dentro un sotto-oggetto chiamato ‘props’
     // – Vengono applicate come proprietà dell’oggetto globale ‘window’
     // – Vengono applicate come proprietà dell’oggetto ‘document’