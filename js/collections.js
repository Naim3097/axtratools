// Collections functionality
(function() {
    'use strict';

    const modal = document.getElementById('createCollectionModal');
    const createBtn = document.getElementById('createCollectionBtn');
    const emptyCreateBtn = document.getElementById('emptyCreateBtn');
    const form = document.getElementById('createCollectionForm');
    const collectionsGrid = document.getElementById('collectionsGrid');
    const emptyState = document.getElementById('emptyState');

    // Load collections
    function loadCollections() {
        const collections = JSON.parse(localStorage.getItem('collections')) || [];
        
        if (collections.length === 0) {
            collectionsGrid.style.display = 'none';
            emptyState.style.display = 'block';
        } else {
            collectionsGrid.style.display = 'grid';
            emptyState.style.display = 'none';
            displayCollections(collections);
        }
    }

    // Display collections
    function displayCollections(collections) {
        collectionsGrid.innerHTML = collections.map(collection => {
            const moduleCount = collection.modules ? collection.modules.length : 0;
            const createdDate = new Date(collection.created).toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                year: 'numeric'
            });

            return `
                <div class="product-card" style="cursor: pointer;" data-collection-id="${collection.id}">
                    <div style="padding: 24px;">
                        <div style="display: flex; align-items: start; justify-content: space-between; margin-bottom: 16px;">
                            <div style="flex: 1;">
                                <h3 style="font-size: 18px; font-weight: 600; margin-bottom: 8px; color: var(--text-primary);">
                                    ${collection.name}
                                </h3>
                                <p style="font-size: 14px; color: var(--text-secondary); line-height: 1.5;">
                                    ${collection.description || 'No description'}
                                </p>
                            </div>
                            <button class="delete-collection" data-id="${collection.id}" title="Delete collection" style="background: none; border: none; cursor: pointer; color: #9ca3af; padding: 4px; margin: -4px;">
                                <svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                                    <path d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/>
                                </svg>
                            </button>
                        </div>
                        
                        <div style="display: flex; align-items: center; gap: 16px; padding: 12px 0; border-top: 1px solid #f3f4f6; font-size: 13px; color: var(--text-secondary);">
                            <span>
                                <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" style="display: inline-block; vertical-align: middle; margin-right: 4px;">
                                    <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/>
                                </svg>
                                ${moduleCount} modules
                            </span>
                            <span>
                                <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" style="display: inline-block; vertical-align: middle; margin-right: 4px;">
                                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
                                    <line x1="16" y1="2" x2="16" y2="6"/>
                                    <line x1="8" y1="2" x2="8" y2="6"/>
                                    <line x1="3" y1="10" x2="21" y2="10"/>
                                </svg>
                                ${createdDate}
                            </span>
                        </div>

                        <div style="display: flex; gap: 8px; margin-top: 16px;">
                            <button class="view-collection btn-product-primary" data-id="${collection.id}" style="flex: 1; font-size: 14px; padding: 10px 16px;">
                                View Collection
                            </button>
                            <button class="add-modules" data-id="${collection.id}" class="btn-product-secondary" style="padding: 10px 16px; background: white; border: 1px solid #e5e7eb; border-radius: 8px; font-size: 14px; font-weight: 500; color: var(--text-primary); cursor: pointer; transition: all 0.2s;">
                                Add Modules
                            </button>
                        </div>
                    </div>
                </div>
            `;
        }).join('');

        // Add event listeners
        document.querySelectorAll('.delete-collection').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                deleteCollection(btn.dataset.id);
            });
        });

        document.querySelectorAll('.view-collection').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                viewCollection(btn.dataset.id);
            });
        });

        document.querySelectorAll('.add-modules').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                window.location.href = '../browse.html?collection=' + btn.dataset.id;
            });
        });
    }

    // Create new collection
    function createCollection(name, description) {
        const collections = JSON.parse(localStorage.getItem('collections')) || [];
        
        const newCollection = {
            id: 'collection_' + Date.now(),
            name: name,
            description: description,
            modules: [],
            created: new Date().toISOString()
        };
        
        collections.push(newCollection);
        localStorage.setItem('collections', JSON.stringify(collections));
        
        // Track event
        if (window.marketplaceApp) {
            window.marketplaceApp.trackEvent('collection_created', { name: name });
            window.marketplaceApp.showNotification('Collection created successfully!');
        }
        
        loadCollections();
    }

    // Delete collection
    function deleteCollection(collectionId) {
        if (!confirm('Are you sure you want to delete this collection?')) {
            return;
        }
        
        let collections = JSON.parse(localStorage.getItem('collections')) || [];
        collections = collections.filter(c => c.id !== collectionId);
        localStorage.setItem('collections', JSON.stringify(collections));
        
        // Track event
        if (window.marketplaceApp) {
            window.marketplaceApp.trackEvent('collection_deleted', { id: collectionId });
            window.marketplaceApp.showNotification('Collection deleted');
        }
        
        loadCollections();
    }

    // View collection (redirect to detail page)
    function viewCollection(collectionId) {
        window.location.href = `collection-detail.html?id=${collectionId}`;
    }

    // Open modal
    function openModal() {
        modal.style.display = 'flex';
        document.getElementById('collectionName').focus();
    }

    // Close modal
    function closeModal() {
        modal.style.display = 'none';
        form.reset();
    }

    // Event listeners
    createBtn.addEventListener('click', openModal);
    emptyCreateBtn.addEventListener('click', openModal);
    
    document.querySelectorAll('.modal-close').forEach(btn => {
        btn.addEventListener('click', closeModal);
    });
    
    document.querySelector('.modal-overlay').addEventListener('click', closeModal);
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('collectionName').value;
        const description = document.getElementById('collectionDesc').value;
        
        createCollection(name, description);
        closeModal();
    });

    // Track page visit
    if (window.marketplaceApp) {
        window.marketplaceApp.trackEvent('page_visit', { page: 'collections' });
    }

    // Load collections on page load
    loadCollections();

})();
