
// ========================================
// 01. PORTFOLIO CONFIGURATION
// ========================================

const folders = ['assets', 'assests'];


// ========================================
// 02. PROFILE IMAGE
// ========================================

const portrait = document.querySelector('.orbit img');

if (portrait) {

    let attempt = 0;

    portrait.onload = () => {
        portrait.hidden = false;
    };

    portrait.onerror = () => {

        attempt++;

        if (attempt < folders.length) {
            portrait.src = folders[attempt] + '/profile.png';
        } else {
            portrait.hidden = true;
        }

    };

    portrait.src = folders[0] + '/profile.png';

}


// ========================================
// 03. RESUME DOWNLOAD VALIDATION
// ========================================

async function checkResume() {

    const links = document.querySelectorAll(
        '[data-resume], #resume'
    );

    if (!links.length) return;

    links.forEach(link => {
        link.hidden = true;
    });

    const filenames = [
        'resume.pdf',
        'Sajith_Shaik_Resume.pdf',
        'Sajith_Shaik_DevOps_Resume.pdf'
    ];

    for (const folder of folders) {

        for (const name of filenames) {

            const path = folder + '/' + name;

            try {

                const response = await fetch(path);

                if (!response.ok) continue;

                const file = await response.blob();

                const signature =
                    await file.slice(0, 5).text();

                if (signature !== '%PDF-') continue;

                links.forEach(link => {

                    link.href = path;
                    link.hidden = false;

                });

                return;

            } catch (error) {

                console.warn(
                    'Resume validation failed:',
                    path
                );

            }

        }

    }

    console.warn('No valid resume PDF found.');

}

checkResume();


// ========================================
// 04. PROFESSIONAL EXPERIENCE
// ========================================

function monthNumber(value) {

    if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(value)) {
        return NaN;
    }

    const [year, month] =
        value.split('-').map(Number);

    return year * 12 + month - 1;

}

const jobs = document.querySelectorAll(
    '.timeline article'
);

const months = new Set();

const today = new Date();

const current =
    today.getFullYear() * 12 + today.getMonth();

for (const job of jobs) {

    if (!job.dataset.start) continue;

    const start = monthNumber(job.dataset.start);

    const end = job.dataset.end
        ? monthNumber(job.dataset.end)
        : current;

    if (
        !Number.isFinite(start) ||
        !Number.isFinite(end)
    ) continue;

    for (
        let i = start;
        i <= Math.min(end, current);
        i++
    ) {

        months.add(i);

    }

}

const totalYears = Math.floor(months.size / 12);

const totalExperience =
    document.querySelector('#total');

if (totalExperience && months.size) {

    totalExperience.textContent =
        totalYears + '+ years across ' +
        jobs.length + ' companies';

}


// UPDATE ABOUT ME EXPERIENCE COUNTER

const experienceYears =
    document.getElementById('experienceYears');

if (experienceYears && months.size) {

    experienceYears.textContent =
        totalYears + '+';

}


// ========================================
// 05. TIMELINE ANIMATION
// ========================================

if ('IntersectionObserver' in window) {

    const observer = new IntersectionObserver(

        entries => {

            for (const item of entries) {

                if (item.isIntersecting) {

                    item.target.classList.add(
                        'arrived'
                    );

                    observer.unobserve(
                        item.target
                    );

                }

            }

        },

        {
            threshold: 0.1
        }

    );

    jobs.forEach(job => observer.observe(job));

} else {

    jobs.forEach(job => {
        job.classList.add('arrived');
    });

}


// ========================================
// 06. CONTACT POPUP
// ========================================

function openContact() {

    const modal =
        document.getElementById('contactModal');

    if (modal && !modal.open) {

        modal.showModal();

    }

}

function closeContact() {

    const modal =
        document.getElementById('contactModal');

    if (modal && modal.open) {

        modal.close();

    }

}


// ========================================
// 07. CLOSE POPUP ON OUTSIDE CLICK
// ========================================

const contactModal =
    document.getElementById('contactModal');

if (contactModal) {

    contactModal.addEventListener(
        'click',
        function (event) {

            if (event.target === this) {

                const rect =
                    this.getBoundingClientRect();

                if (
                    event.clientX < rect.left ||
                    event.clientX > rect.right ||
                    event.clientY < rect.top ||
                    event.clientY > rect.bottom
                ) {

                    closeContact();

                }

            }

        }
    );

}


// ========================================
// 08. ACTIVE NAVIGATION
// ========================================

const sections = document.querySelectorAll(
    'main section[id]'
);

const navLinks = document.querySelectorAll(
    'nav a[href^="#"]'
);

function updateActiveNavigation() {

    let activeSection = 'home';

    sections.forEach(section => {

        if (
            section.getBoundingClientRect().top
            <= 150
        ) {

            activeSection = section.id;

        }

    });

    const atBottom =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 10;

    if (atBottom && sections.length) {

        activeSection =
            sections[sections.length - 1].id;

    }

    navLinks.forEach(link => {

        const isActive =
            link.getAttribute('href') ===
            '#' + activeSection;

        link.classList.toggle(
            'active',
            isActive
        );

        if (isActive) {

            link.setAttribute(
                'aria-current',
                'location'
            );

        } else {

            link.removeAttribute(
                'aria-current'
            );

        }

    });

}

window.addEventListener(
    'scroll',
    updateActiveNavigation,
    { passive: true }
);

window.addEventListener(
    'resize',
    updateActiveNavigation
);

updateActiveNavigation();


// ========================================
// 09. AUTOMATIC FOOTER YEAR
// ========================================

const year = document.getElementById('year');

if (year) {

    year.textContent = today.getFullYear();

}
