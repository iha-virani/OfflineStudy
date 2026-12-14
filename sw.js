// Export current localStorage flashcards to a downloadable JSON file
document.getElementById('exportBtn').addEventListener('click', () => {
    const flashcards = localStorage.getItem('offlineStudy_cards') || '[]';
    const blob = new Blob([flashcards], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    
    const a = document.createElement('a');
    a.href = url;
    a.download = `studypack-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  });
  
  // Import shared study packs from a peer's file
  document.getElementById('importFile').addEventListener('change', (event) => {
    const file = event.target.files[0];
    if (!file) return;
  
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const importedCards = JSON.parse(e.target.result);
        // Merge with existing localStorage cards or replace them
        const existingCards = JSON.parse(localStorage.getItem('offlineStudy_cards') || '[]');
        const combinedCards = [...existingCards, ...importedCards];
        
        localStorage.setItem('offlineStudy_cards', JSON.stringify(combinedCards));
        alert(`Successfully imported ${importedCards.length} flashcards!`);
        location.reload(); // Refresh to render new cards
      } catch (err) {
        alert('Invalid study pack JSON file.');
      }
    };
    reader.readAsText(file);
  });