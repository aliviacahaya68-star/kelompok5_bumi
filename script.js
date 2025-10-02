document.addEventListener('DOMContentLoaded', function() {
    // Chart.js setup for salesChart if exists
    if (document.getElementById('salesChart')) {
        const ctx = document.getElementById('salesChart').getContext('2d');
        const salesChart = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'],
                datasets: [{
                    label: 'Penjualan Bulanan (Rp)',
                    data: [5000000, 7000000, 6000000, 8000000, 7500000, 9000000, 8500000, 9500000, 7000000, 8000000, 8500000, 9000000],
                    backgroundColor: 'rgba(231, 76, 60, 0.7)',
                    borderColor: 'rgba(231, 76, 60, 1)',
                    borderWidth: 1,
                    borderRadius: 5
                }]
            },
            options: {
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            callback: function(value) {
                                return 'Rp ' + value.toLocaleString();
                            }
                        }
                    }
                },
                responsive: true,
                plugins: {
                    legend: {
                        display: true,
                        position: 'top'
                    },
                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                return 'Rp ' + context.parsed.y.toLocaleString();
                            }
                        }
                    }
                }
            }
        });
    }

    const content = document.querySelector('.content');

    // Page content templates
    const pages = {
        home: `
            <h1>Welcome to Fashion Hub</h1>
            <section class="statistic-area">
                <h2>statistic toko</h2>
                <div class="card-container">
                    <div class="stat-card glass-morphism">
                        <i class="fas fa-tshirt"></i>
                        <h3>Stok kaos ada</h3>
                        <p>150</p>
                    </div>
                    <div class="stat-card glass-morphism">
                        <i class="fas fa-skirt"></i>
                        <h3>rok terjual hari ini</h3>
                        <p>25</p>
                    </div>
                    <div class="stat-card glass-morphism">
                        <i class="fas fa-socks"></i>
                        <h3>Tersedia Celana</h3>
                        <p>80</p>
                    </div>
                </div>
            </section>
            <section class="info-area">
                <h2>Aktivitas Terkini</h2>
                <div class="activity-box glass-morphism">
                    <h3 style="color: #ff8c00; font-weight: bold;">Event has started</h3>
                </div>
            </section>
        `,
        data: `
            <h1>Data Barang </h1>
            <p>Select a category from the dropdown to view details.</p>
        `,
        mens: `
            <h1>Pakaian Pria</h1>
            <section class="statistic-area">
                <h2>Pakain Pria</h2>
                <div class="card-container">
                    <div class="stat-card glass-morphism">
                        <i class="fas fa-tshirt"></i>
                        <h3>kemeja pria</h3>
                        <p>100</p>
                    </div>
                    <div class="stat-card glass-morphism">
                        <i class="fas fa-socks"></i>
                        <h3>celana pria</h3>
                        <p>50</p>
                    </div>
                </div>
            </section>
        `,
        womens: `
            <h1>pakaian wanita</h1>
            <section class="statistic-area">
                <h2>barang wanita</h2>
                <div class="card-container">
                    <div class="stat-card glass-morphism">
                        <i class="fas fa-skirt"></i>
                        <h3>rok wanita</h3>
                        <p>75</p>
                    </div>
                    <div class="stat-card glass-morphism">
                        <i class="fas fa-tshirt"></i>
                        <h3>atasan wanita</h3>
                        <p>120</p>
                    </div>
                </div>
            </section>
        `,
        childrens: `
            <h1>pakaian anak anak</h1>
            <section class="statistic-area">
                <h2>barang anak anak </h2>
                <div class="card-container">
                    <div class="stat-card glass-morphism">
                        <i class="fas fa-tshirt"></i>
                        <h3>kemeja anak anak</h3>
                        <p>80</p>
                    </div>
                    <div class="stat-card glass-morphism">
                        <i class="fas fa-socks"></i>
                        <h3>celana anak anak</h3>
                        <p>60</p>
                    </div>
                </div>
            </section>
        `,
        accessories: `
            <h1>aksesoris pakaian</h1>
            <section class="statistic-area">
                <h2>Aksesoris</h2>
                <div class="card-container">
                    <div class="stat-card glass-morphism">
                        <i class="fas fa-hat-cowboy"></i>
                        <h3>topi</h3>
                        <p>30</p>
                    </div>
                    <div class="stat-card glass-morphism">
                        <i class="fas fa-glasses"></i>
                        <h3>kacamata</h3>
                        <p>45</p>
                    </div>
                </div>
            </section>
        `,
        transactions: `
            <h1>Transasisi</h1>
            <p>lihat transisi terbaru disini</p>
            <div class="activity-box glass-morphism">
                <h3>daftar transisi</h3>
                <ul>
                    <li>Sale #1234 - $50</li>
                    <li>Sale #1235 - $30</li>
                    <li>Return #1236 - $20</li>
                </ul>
            </div>
        `,
        inventory: `
            <h1>Inventaris</h1>
            <p>atur invenntaris anda</p>
            <section class="statistic-area">
                <h2>tingkat persediaan</h2>
                <div class="card-container">
                    <div class="stat-card glass-morphism">
                        <i class="fas fa-box"></i>
                        <h3>Total barang</h3>
                        <p>500</p>
                    </div>
                    <div class="stat-card glass-morphism">
                        <i class="fas fa-exclamation-triangle"></i>
                        <h3>stok rendah</h3>
                        <p>10</p>
                    </div>
                </div>
            </section>
        `,
        reports: `
            <h1>posting ulang</h1>
            <p>Generate and view reports.</p>
            <div class="activity-box glass-morphism">
                <h3>laporan penjualan bulanan</h3>
                <p>jumlah penjualan: $10,000</p>
            </div>
        `,
        settings: `
            <h1>pengaturan</h1>
            <p>pengaturan dasboard.</p>
            <div class="activity-box glass-morphism">
                <h3>pilihan</h3>
                <ul>
                    <li>mengubah tema</li>
                    <li>perbarui profil</li>
                    <li>pengaturan keamanan</li>
                </ul>
            </div>
        `
    };

    // Function to load page
    function loadPage(page) {
        content.innerHTML = pages[page] || pages.home;
        // Update active menu item
        document.querySelectorAll('.menu-item').forEach(item => item.classList.remove('active'));
        const activeItem = document.querySelector(`[data-page="${page}"]`);
        if (activeItem) {
            activeItem.classList.add('active');
        }
    }

    // Event listeners for menu items
    document.querySelectorAll('.menu-item, .dropdown-menu a').forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            const page = this.getAttribute('data-page');
            if (page) {
                loadPage(page);
            }
        });
    });

    // Dropdown toggle for sidebar
    const dropdownToggle = document.querySelector('.dropdown-toggle');
    if (dropdownToggle) {
        dropdownToggle.addEventListener('click', function(e) {
            e.preventDefault();
            const dropdownMenu = this.closest('.dropdown-parent').querySelector('.dropdown-menu');
            dropdownMenu.classList.toggle('show');
            this.querySelector('.dropdown-icon').classList.toggle('rotate');
        });
    }

    // Menu toggle for mobile sidebar
    const menuToggle = document.querySelector('.menu-toggle');
    if (menuToggle) {
        menuToggle.addEventListener('click', function() {
            const sidebar = document.querySelector('.sidebar');
            sidebar.classList.toggle('open');
        });
    }

    // Load home page initially
    loadPage('home');
});
