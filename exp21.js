const dropArea = document.getElementById('dropArea');
const fileInput = document.getElementById('fileInput');
const fileList = document.getElementById('fileList');

let filesArray = [];

// Click to open file dialog
dropArea.addEventListener('click', () => fileInput.click());

// File selection
fileInput.addEventListener('change', (e) => handleFiles(e.target.files));

// Drag & Drop
dropArea.addEventListener('dragover', (e) => {
  e.preventDefault();
  dropArea.classList.add('hover');
});

dropArea.addEventListener('dragleave', () => {
  dropArea.classList.remove('hover');
});

dropArea.addEventListener('drop', (e) => {
  e.preventDefault();
  dropArea.classList.remove('hover');
  handleFiles(e.dataTransfer.files);
});

// Handle files
function handleFiles(selectedFiles){
  [...selectedFiles].forEach(file => {
    filesArray.push(file);
  });
  updateFileList();
}

// Update file list display
function updateFileList(){
  fileList.innerHTML = '';
  filesArray.forEach((file, index) => {
    const fileItem = document.createElement('div');
    fileItem.className = 'file-item';

    let fileContent = '';

    if(file.type.startsWith('image/')){
      fileContent = `<img src="${URL.createObjectURL(file)}" alt="${file.name}">`;
    }

    fileContent += `<span>${file.name}</span>
                    <button class="remove-btn" onclick="removeFile(${index})">Remove</button>`;

    fileItem.innerHTML = fileContent;
    fileList.appendChild(fileItem);
  });
}

// Remove file
function removeFile(index){
  filesArray.splice(index, 1);
  updateFileList();
}
