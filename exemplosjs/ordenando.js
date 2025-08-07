// Troca os elementos de posição no vetor
const swap = (vetor, i, j) => {
    const temp = vetor[i];
    vetor[i] = vetor[j];
    vetor[j] = temp;
  };
  
  // Embaralha os elementos do vetor com base na quantidade de trocas
  const shuffle = (vetor, trocas) => {
    for (let i = 0; i < trocas; i++) {
      let a = Math.floor(Math.random() * vetor.length);
      let b = Math.floor(Math.random() * vetor.length);
      swap(vetor, a, b);
    }
  };
  
  // Bubble Sort
  const bubble_sort = (vetor) => {
    for (let i = 0; i < vetor.length - 1; i++) {
      for (let j = 0; j < vetor.length - 1 - i; j++) {
        if (vetor[j] > vetor[j + 1]) {
          swap(vetor, j, j + 1);
        }
      }
    }
  };
  
  // Selection Sort
  const selection_sort = (vetor) => {
    for (let i = 0; i < vetor.length - 1; i++) {
      let minIndex = i;
      for (let j = i + 1; j < vetor.length; j++) {
        if (vetor[j] < vetor[minIndex]) {
          minIndex = j;
        }
      }
      swap(vetor, i, minIndex);
    }
  };
  
  // Particionamento para Quick Sort
  const particionamento = (vetor, inicio, fim, pivot) => {
    while (inicio <= fim) {
      while (vetor[inicio] < pivot) inicio++;
      while (vetor[fim] > pivot) fim--;
      if (inicio <= fim) {
        swap(vetor, inicio, fim);
        inicio++;
        fim--;
      }
    }
    return inicio;
  };
  
  // Quick Sort recursivo
  const quick_sort = (vetor, inicio, fim) => {
    if (inicio >= fim) return;
  
    const meio = Math.floor((inicio + fim) / 2);
    const pivot = vetor[meio];
    const index = particionamento(vetor, inicio, fim, pivot);
  
    quick_sort(vetor, inicio, index - 1);
    quick_sort(vetor, index, fim);
  };
  