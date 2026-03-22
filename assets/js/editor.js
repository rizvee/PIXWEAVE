/* assets/js/editor.js */

class PixWeaveEditor {
  constructor() {
    this.state = {
      photos: [], // Array of { id, url, name }
      layout: 'quad-grid',
      ratio: '1-1',
      frame: 'white',
      gap: 10,
      radius: 0,
      globalFilter: 'none',
      cells: {} // cellId -> { photoId, filter, transform }
    };
    
    this.history = [];
    this.historyIndex = -1;
    this.isHandlingHistory = false;
    
    // Limits
    this.MAX_PHOTOS = 50;
    this.MAX_HISTORY = 30;

    // DOM Elements
    this.elements = {
      canvas: document.getElementById('main-canvas'),
      canvasPadding: document.getElementById('canvas-padding'),
      canvasGrid: document.getElementById('canvas-grid'),
      photoGallery: document.getElementById('photo-gallery'),
      dropZone: document.getElementById('drop-zone'),
      photoInput: document.getElementById('photo-input'),
      photoCount: document.getElementById('photo-count'),
      clearPhotosBtn: document.getElementById('clear-photos-btn'),
      
      // Selectors & inputs
      ratioSelect: document.getElementById('ratio-select'),
      categorySelect: document.getElementById('layout-category'),
      layoutsContainer: document.getElementById('layouts-container'),
      frameSelect: document.getElementById('frame-select'),
      globalFilterSelect: document.getElementById('global-filter'),
      gapSlider: document.getElementById('gap-slider'),
      radiusSlider: document.getElementById('radius-slider'),
      gapValue: document.getElementById('gap-value'),
      radiusValue: document.getElementById('radius-value'),

      // Buttons
      btnUndo: document.getElementById('btn-undo'),
      btnRedo: document.getElementById('btn-redo'),
      btnClearCanvas: document.getElementById('btn-clear-canvas'),
      btnExportModal: document.getElementById('btn-export-modal'),

      // Modals
      exportModal: document.getElementById('export-modal'),
      closeExport: document.getElementById('close-export'),
      exportBtns: {
        '1x': document.getElementById('export-png-1x'),
        '2x': document.getElementById('export-png-2x'),
        '4x': document.getElementById('export-png-4x'),
        'jpeg': document.getElementById('export-jpeg')
      }
    };

    this.draggedPhotoId = null;

    this.init();
  }

  init() {
    this.populateSelects();
    this.bindEvents();
    this.renderLayouts();
    this.saveState(); // Initial state
    this.applyState();
  }

  populateSelects() {
    // Aspect Ratios
    PixWeaveData.aspectRatios.forEach(r => {
      this.elements.ratioSelect.add(new Option(r.name, r.id));
    });

    // Frames
    PixWeaveData.frames.forEach(f => {
      this.elements.frameSelect.add(new Option(f.name, f.id));
    });

    // Filters
    PixWeaveData.filters.forEach(f => {
      this.elements.globalFilterSelect.add(new Option(f.name, f.id));
    });

    // Initial values based on default state
    this.elements.ratioSelect.value = this.state.ratio;
    this.elements.frameSelect.value = this.state.frame;
    this.elements.globalFilterSelect.value = this.state.globalFilter;
    this.elements.gapSlider.value = this.state.gap;
    this.elements.radiusSlider.value = this.state.radius;
  }

  showToast(message) {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    container.appendChild(toast);
    
    setTimeout(() => toast.classList.add('show'), 10);
    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => toast.remove(), 300);
    }, 3000);
  }

  /* ====================== STATE & HISTORY ====================== */
  
  saveState() {
    if (this.isHandlingHistory) return;
    
    // Deep copy state (excluding photos array metadata to save space, but we need photoIds)
    const stateCopy = JSON.parse(JSON.stringify(this.state));
    
    // If not at end of history, slice it
    if (this.historyIndex < this.history.length - 1) {
      this.history = this.history.slice(0, this.historyIndex + 1);
    }
    
    this.history.push(stateCopy);
    if (this.history.length > this.MAX_HISTORY) {
      this.history.shift();
    } else {
      this.historyIndex++;
    }
    
    this.updateHistoryButtons();
  }

  updateHistoryButtons() {
    this.elements.btnUndo.disabled = this.historyIndex <= 0;
    this.elements.btnRedo.disabled = this.historyIndex >= this.history.length - 1;
  }

  undo() {
    if (this.historyIndex > 0) {
      this.historyIndex--;
      this.restoreState();
    }
  }

  redo() {
    if (this.historyIndex < this.history.length - 1) {
      this.historyIndex++;
      this.restoreState();
    }
  }

  restoreState() {
    this.isHandlingHistory = true;
    this.state = JSON.parse(JSON.stringify(this.history[this.historyIndex]));
    
    // Update inputs
    this.elements.ratioSelect.value = this.state.ratio;
    this.elements.frameSelect.value = this.state.frame;
    this.elements.gapSlider.value = this.state.gap;
    this.elements.radiusSlider.value = this.state.radius;
    this.elements.globalFilterSelect.value = this.state.globalFilter;
    this.elements.gapValue.textContent = this.state.gap;
    this.elements.radiusValue.textContent = this.state.radius;
    
    this.renderLayouts();
    this.applyState();
    this.updateHistoryButtons();
    this.isHandlingHistory = false;
  }

  /* ====================== EVENT BINDINGS ====================== */

  bindEvents() {
    // Tabs
    document.querySelectorAll('.sidebar-tab').forEach(tab => {
        // Find closest button or use target, assuming standard tab structure from collage.html
        tab.addEventListener('click', (e) => {
            const targetId = e.target.getAttribute('data-target');
            if(!targetId) return;
            // Remove active from all tabs & panels
            document.querySelectorAll('.sidebar-tab').forEach(t => t.classList.remove('active'));
            document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
            // Add to current
            e.target.classList.add('active');
            document.getElementById(targetId).classList.add('active');
        });
    });

    // Inputs
    this.elements.ratioSelect.addEventListener('change', (e) => {
      this.state.ratio = e.target.value;
      this.saveState();
      this.applyState();
    });

    this.elements.gapSlider.addEventListener('input', (e) => {
      this.state.gap = e.target.value;
      this.elements.gapValue.textContent = this.state.gap;
      this.applyState();
    });
    this.elements.gapSlider.addEventListener('change', () => this.saveState());

    this.elements.radiusSlider.addEventListener('input', (e) => {
      this.state.radius = e.target.value;
      this.elements.radiusValue.textContent = this.state.radius;
      this.applyState(); // Apply live
    });
    this.elements.radiusSlider.addEventListener('change', () => this.saveState());

    this.elements.frameSelect.addEventListener('change', (e) => {
      this.state.frame = e.target.value;
      this.saveState();
      this.applyState();
    });

    this.elements.globalFilterSelect.addEventListener('change', (e) => {
      this.state.globalFilter = e.target.value;
      this.saveState();
      this.applyState();
    });

    this.elements.categorySelect.addEventListener('change', () => this.renderLayouts());

    // Toolbar Buttons
    this.elements.btnUndo.addEventListener('click', () => this.undo());
    this.elements.btnRedo.addEventListener('click', () => this.redo());
    this.elements.btnClearCanvas.addEventListener('click', () => {
      this.state.cells = {};
      this.saveState();
      this.applyState();
    });

    // Photo Uploads
    this.elements.dropZone.addEventListener('click', () => this.elements.photoInput.click());
    this.elements.dropZone.addEventListener('dragover', (e) => {
      e.preventDefault();
      this.elements.dropZone.classList.add('dragover');
    });
    this.elements.dropZone.addEventListener('dragleave', () => this.elements.dropZone.classList.remove('dragover'));
    this.elements.dropZone.addEventListener('drop', (e) => {
      e.preventDefault();
      this.elements.dropZone.classList.remove('dragover');
      if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
        this.handleFiles(e.dataTransfer.files);
      }
    });
    this.elements.photoInput.addEventListener('change', (e) => {
      this.handleFiles(e.target.files);
      this.elements.photoInput.value = ''; // reset
    });

    this.elements.clearPhotosBtn.addEventListener('click', () => {
      if(confirm('Clear all uploaded photos? This will remove them from the canvas as well.')){
        this.state.photos = [];
        this.state.cells = {};
        this.renderGallery();
        this.saveState();
        this.applyState();
      }
    });

    // Keyboard shortcuts (Undo/Redo)
    window.addEventListener('keydown', (e) => {
      if (e.ctrlKey || e.metaKey) {
        if (e.key === 'z') {
          e.preventDefault();
          this.undo();
        } else if (e.key === 'y') {
          e.preventDefault();
          this.redo();
        }
      }
    });

    // Export Modals
    this.elements.btnExportModal.addEventListener('click', () => this.elements.exportModal.classList.add('active'));
    this.elements.closeExport.addEventListener('click', () => this.elements.exportModal.classList.remove('active'));
    
    this.elements.exportBtns['1x'].addEventListener('click', () => this.exportCollage('png', 1));
    this.elements.exportBtns['2x'].addEventListener('click', () => this.exportCollage('png', 2));
    this.elements.exportBtns['4x'].addEventListener('click', () => this.exportCollage('png', 4));
    this.elements.exportBtns['jpeg'].addEventListener('click', () => this.exportCollage('jpeg', 2)); // High Quality JPEG
  }

  /* ====================== PHOTOS & GALLERY ====================== */

  handleFiles(files) {
    let addCount = 0;
    for (let i = 0; i < files.length; i++) {
        if (this.state.photos.length >= this.MAX_PHOTOS) {
            this.showToast('Maximum 50 photos allowed.');
            break;
        }
        const file = files[i];
        if (!file.type.match('image.*')) continue;
        
        const photoUrl = URL.createObjectURL(file);
        const photoId = 'photo_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
        
        this.state.photos.push({
            id: photoId,
            url: photoUrl,
            name: file.name
        });
        addCount++;
    }

    if (addCount > 0) {
        this.renderGallery();
        this.saveState(); // Photos array in state just for tracking count and IDs (urls stay same)
    }
  }

  renderGallery() {
    this.elements.photoCount.textContent = this.state.photos.length;
    this.elements.photoGallery.innerHTML = '';
    
    this.state.photos.forEach(photo => {
      const thumb = document.createElement('div');
      thumb.className = 'photo-thumbnail';
      thumb.draggable = true;
      thumb.dataset.id = photo.id;
      
      const img = document.createElement('img');
      img.src = photo.url;
      
      const removeBtn = document.createElement('button');
      removeBtn.className = 'remove-photo';
      removeBtn.innerHTML = '<i class="fas fa-times"></i>';
      removeBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.removePhoto(photo.id);
      });
      
      thumb.addEventListener('dragstart', (e) => {
        this.draggedPhotoId = photo.id;
        e.dataTransfer.setData('text/plain', photo.id);
        e.dataTransfer.effectAllowed = 'copy';
      });

      // Allow clicking thumbnail to assign to first empty cell
      thumb.addEventListener('click', () => {
         this.autoAssignPhoto(photo.id);
      });

      thumb.appendChild(img);
      thumb.appendChild(removeBtn);
      this.elements.photoGallery.appendChild(thumb);
    });
  }

  removePhoto(photoId) {
    this.state.photos = this.state.photos.filter(p => p.id !== photoId);
    
    // Remove from cells if used
    let cellsChanged = false;
    for (const cellId in this.state.cells) {
        if (this.state.cells[cellId].photoId === photoId) {
            delete this.state.cells[cellId];
            cellsChanged = true;
        }
    }
    
    this.renderGallery();
    if (cellsChanged) {
        this.applyState();
    }
    this.saveState();
  }

  autoAssignPhoto(photoId) {
      const layoutData = PixWeaveData.layoutMap[this.state.layout];
      for (let i = 1; i <= layoutData.cells; i++) {
          const cellId = `c${i}`;
          if (!this.state.cells[cellId]) {
              this.state.cells[cellId] = { photoId, filter: 'none' };
              this.saveState();
              this.applyState();
              return;
          }
      }
      this.showToast('No empty cells available');
  }

  getPhotoUrl(photoId) {
    const photo = this.state.photos.find(p => p.id === photoId);
    return photo ? photo.url : null;
  }

  /* ====================== UI UPDATES (LAYOUT TAB) ====================== */

  renderLayouts() {
    const category = this.elements.categorySelect.value;
    this.elements.layoutsContainer.innerHTML = '';
    
    const filteredLayouts = category === 'all' 
      ? PixWeaveData.layouts 
      : PixWeaveData.layouts.filter(l => l.category === category);

    filteredLayouts.forEach(layout => {
      const item = document.createElement('div');
      item.className = `layout-item ${this.state.layout === layout.id ? 'active' : ''}`;
      item.addEventListener('click', () => {
        this.state.layout = layout.id;
        // Re-render layouts to upate active class
        this.renderLayouts();
        this.saveState();
        this.applyState();
      });

      const preview = document.createElement('div');
      preview.className = 'layout-preview';
      preview.style.display = 'grid';
      preview.style.gap = '2px';
      preview.style.gridTemplateColumns = layout.cols;
      preview.style.gridTemplateRows = layout.rows;
      if (layout.areas) {
        preview.style.gridTemplateAreas = layout.areas.join(' ');
      }

      for (let i = 0; i < layout.cells; i++) {
        const cell = document.createElement('div');
        cell.style.backgroundColor = '#666';
        if (layout.areas) cell.style.gridArea = `c${i+1}`;
        preview.appendChild(cell);
      }

      item.appendChild(preview);
      this.elements.layoutsContainer.appendChild(item);
    });
  }

  /* ====================== MAIN RENDER (CANVAS) ====================== */

  applyState() {
    const layoutConfig = PixWeaveData.layoutMap[this.state.layout];
    const aspectConfig = PixWeaveData.aspectRatioMap[this.state.ratio];
    const frameConfig = PixWeaveData.frameMap[this.state.frame];
    
    const cw = this.elements.canvas.parentElement.clientWidth - 40; // padding
    const ch = this.elements.canvas.parentElement.clientHeight - 40;
    
    // Determine canvas size to fit within container
    let finalWidth, finalHeight;
    const containerRatio = cw / ch;

    if (aspectConfig.ratio > containerRatio) {
      finalWidth = cw;
      finalHeight = cw / aspectConfig.ratio;
    } else {
      finalHeight = ch;
      finalWidth = ch * aspectConfig.ratio;
    }

    // Never larger than logical size for crispness, but cap at CSS
    this.elements.canvas.style.width = `${Math.round(finalWidth)}px`;
    this.elements.canvas.style.height = `${Math.round(finalHeight)}px`;

    // Apply Frame
    this.elements.canvas.style.backgroundColor = frameConfig.bg;
    this.elements.canvasPadding.style.padding = isNaN(frameConfig.padding) ? frameConfig.padding : `${frameConfig.padding}px`;
    if (frameConfig.innerBorder) this.elements.canvasGrid.style.border = frameConfig.innerBorder;
    if (frameConfig.css) this.elements.canvas.style.cssText += frameConfig.css;
    
    // Apply Global Filter to canvas (optional: apply to cells instead to not affect frame)
    // Actually, usually better to apply filter to the pictures only, so frame stays clean
    
    // Apply Grid Layout
    this.elements.canvasGrid.style.gridTemplateColumns = layoutConfig.cols;
    this.elements.canvasGrid.style.gridTemplateRows = layoutConfig.rows;
    if (layoutConfig.areas) {
       this.elements.canvasGrid.style.gridTemplateAreas = layoutConfig.areas.join(' ');
    } else {
       this.elements.canvasGrid.style.gridTemplateAreas = 'none';
    }
    this.elements.canvasGrid.style.gap = `${this.state.gap}px`;

    // Generate Cells
    this.elements.canvasGrid.innerHTML = '';
    
    for (let i = 1; i <= layoutConfig.cells; i++) {
      const cellId = `c${i}`;
      const cellData = this.state.cells[cellId];
      
      const cellEl = document.createElement('div');
      cellEl.className = `collage-cell ${!cellData ? 'empty' : ''}`;
      cellEl.dataset.id = cellId;
      if (layoutConfig.areas) cellEl.style.gridArea = cellId;
      cellEl.style.borderRadius = `${this.state.radius}px`;
      
      // Bind Drop Events
      cellEl.addEventListener('dragover', (e) => {
        e.preventDefault();
        cellEl.classList.add('drag-over');
      });
      cellEl.addEventListener('dragleave', () => cellEl.classList.remove('drag-over'));
      cellEl.addEventListener('drop', (e) => {
        e.preventDefault();
        cellEl.classList.remove('drag-over');
        if (this.draggedPhotoId) {
          this.state.cells[cellId] = {
             photoId: this.draggedPhotoId,
             filter: 'none' // default
          };
          this.saveState();
          this.applyState();
          this.draggedPhotoId = null;
        }
      });

      if (cellData && this.getPhotoUrl(cellData.photoId)) {
        const img = document.createElement('img');
        img.src = this.getPhotoUrl(cellData.photoId);
        
        // Filter: combine global filter with local cell filter
        const gFilter = PixWeaveData.filterMap[this.state.globalFilter].filter;
        const lFilter = PixWeaveData.filterMap[cellData.filter].filter;
        
        let finalFilterTokens = [];
        if(gFilter !== 'none') finalFilterTokens.push(gFilter);
        if(lFilter !== 'none') finalFilterTokens.push(lFilter);
        if(finalFilterTokens.length > 0) {
            img.style.filter = finalFilterTokens.join(' ');
        }
        
        cellEl.appendChild(img);

        // Cell Controls Overlay
        const controls = document.createElement('div');
        controls.className = 'cell-controls';
        
        const btnChangeFilter = document.createElement('button');
        btnChangeFilter.className = 'cell-btn';
        btnChangeFilter.innerHTML = '<i class="fas fa-magic"></i>';
        btnChangeFilter.title = 'Cycle Filter';
        btnChangeFilter.addEventListener('click', (e) => {
            e.stopPropagation();
            const filterIds = Object.keys(PixWeaveData.filterMap);
            const currIdx = filterIds.indexOf(cellData.filter);
            const nextIdx = (currIdx + 1) % filterIds.length;
            this.state.cells[cellId].filter = filterIds[nextIdx];
            this.saveState();
            this.applyState();
            this.showToast(`Applied ${PixWeaveData.filterMap[filterIds[nextIdx]].name} filter`);
        });

        const btnRemove = document.createElement('button');
        btnRemove.className = 'cell-btn';
        btnRemove.innerHTML = '<i class="fas fa-trash"></i>';
        btnRemove.title = 'Clear Cell';
        btnRemove.addEventListener('click', (e) => {
            e.stopPropagation();
            delete this.state.cells[cellId];
            this.saveState();
            this.applyState();
        });

        controls.appendChild(btnChangeFilter);
        controls.appendChild(btnRemove);
        cellEl.appendChild(controls);
      }

      this.elements.canvasGrid.appendChild(cellEl);
    }
  }

  /* ====================== EXPORT ====================== */

  async exportCollage(format, scale) {
    // Hide controls during export by modifying CSS temporarily
    document.body.classList.add('exporting');
    this.elements.exportModal.classList.remove('active');
    this.showToast('Rendering collage...');

    // We take the canvas element. Let's make sure it's fully rendered.
    await new Promise(r => setTimeout(r, 100)); // slight pause

    try {
        const canvasEl = this.elements.canvas;
        const originalWidth = canvasEl.offsetWidth;
        const originalHeight = canvasEl.offsetHeight;

        const renderedCanvas = await html2canvas(canvasEl, {
            scale: scale, // 1, 2, 4
            useCORS: true,
            allowTaint: false,
            backgroundColor: null,
            width: originalWidth,
            height: originalHeight
        });

        const mimeType = format === 'jpeg' ? 'image/jpeg' : 'image/png';
        const quality = format === 'jpeg' ? 0.95 : undefined;
        const dataUrl = renderedCanvas.toDataURL(mimeType, quality);

        const a = document.createElement('a');
        a.href = dataUrl;
        a.download = `PixWeave-${Date.now()}.${format === 'jpeg' ? 'jpg' : 'png'}`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);

        this.showToast('Export successful!');
    } catch (err) {
        console.error(err);
        this.showToast('Export failed. Check console.');
    } finally {
        document.body.classList.remove('exporting');
    }
  }
}

// Add CSS to hide controls during export
const style = document.createElement('style');
style.textContent = `
  body.exporting .cell-controls { display: none !important; }
  body.exporting .collage-cell.drag-over { outline: none !important; }
  body.exporting .collage-cell.empty::after { display: none !important; }
`;
document.head.appendChild(style);

// Init Editor on load
window.addEventListener('DOMContentLoaded', () => {
    window.editor = new PixWeaveEditor();
});
