// Four Noble Truths Interactive Script

// Initialize interactive elements
function initializeTruthMindmap() {
    const svg = document.querySelector('.mindmap-tree');
    if (!svg) {
        console.error('SVG mindmap not found');
        return;
    }

    // Create tooltip element
    const tooltip = document.createElement('div');
    tooltip.className = 'tooltip';
    document.body.appendChild(tooltip);

    // Truth data with detailed content
    const truthsData = {
        central: {
            title: 'Tứ Diệu Đế',
            subtitle: 'Bốn chân lý cơ bản của Phật giáo về bản chất khổ đau và con đường giải thoát'
        },
        truth1: {
            title: 'Khổ (Dukkha)',
            description: 'Sự thật về bản chất khổ đau',
            details: [
                'Khổ-khổ: Đau khổ thông thường (sinh, lão, bệnh, tử)',
                'Hoại-khổ: Đau khổ do thay đổi và vô thường',
                'Hành-khổ: Bản chất khổ của các pháp hữu vi'
            ]
        },
        truth2: {
            title: 'Tập (Samudaya)',
            description: 'Nguyên nhân của khổ đau',
            details: [
                'Dục ái: Khao khát lạc thú giác quan',
                'Hữu ái: Khao khát tồn tại vĩnh cửu',
                'Phi hữu ái: Khao khát hủy diệt bản thân'
            ]
        },
        truth3: {
            title: 'Diệt (Nirodha)',
            description: 'Sự chấm dứt khổ đau',
            details: [
                'Niết-bàn: Trạng thái giải thoát hoàn toàn',
                'Dập tắt mọi khao khát và phiền não',
                'Hòa bình tuyệt đối, không còn tái sinh'
            ]
        },
        truth4: {
            title: 'Đạo (Magga)',
            description: 'Con đường dẫn đến giải thoát',
            details: [
                'Bát Chánh Đạo: Tám yếu tố của con đường',
                'Giới: Đạo đức (Chánh Ngữ, Nghiệp, Mạng)',
                'Định: Thiền định (Chánh Tinh Tấn, Niệm, Định)',
                'Tuệ: Trí tuệ (Chánh Kiến, Chánh Tư Duy)'
            ]
        }
    };

    // Add interactivity to central node
    const centralNode = svg.querySelector('#central');
    if (centralNode) {
        addNodeInteractivity(centralNode, truthsData.central, 'central');
    }

    // Add interactivity to truth nodes
    for (let i = 1; i <= 4; i++) {
        const truthNode = svg.querySelector(`#truth${i}`);
        if (truthNode) {
            addNodeInteractivity(truthNode, truthsData[`truth${i}`], `truth${i}`);
        }
    }

    // Add mindfulness tooltip functionality
    initializeMindfulnessTooltips();

    function addNodeInteractivity(node, data, type) {
        node.style.cursor = 'pointer';
        node.setAttribute('tabindex', '0');
        node.setAttribute('role', 'button');
        node.setAttribute('aria-label', `Khám phá ${data.title}`);

        const handleHover = (e) => {
            showTooltip(e, data, type);
            if (type !== 'central') {
                node.style.transform = 'scale(1.1)';
                node.style.transition = 'transform 0.3s ease';
            }
        };

        const handleLeave = () => {
            hideTooltip();
            if (type !== 'central') {
                node.style.transform = 'scale(1)';
            }
        };

        const handleClick = () => {
            if (type !== 'central') {
                const truthNumber = type.replace('truth', '');
                const targetCard = document.querySelector(`[data-truth="${truthNumber}"]`);
                if (targetCard) {
                    hideTooltip();
                    targetCard.scrollIntoView({ behavior: 'smooth', block: 'center' });

                    // Highlight effect
                    targetCard.style.transform = 'scale(1.05)';
                    targetCard.style.transition = 'transform 0.3s ease';
                    setTimeout(() => {
                        targetCard.style.transform = 'scale(1)';
                    }, 1000);
                }
            }
        };

        node.addEventListener('mouseenter', handleHover);
        node.addEventListener('mouseleave', handleLeave);
        node.addEventListener('focus', handleHover);
        node.addEventListener('blur', handleLeave);
        node.addEventListener('click', handleClick);
        node.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleClick();
            }
        });
    }

    let tooltipTimeout;
    let isTooltipActive = false;

    function showTooltip(event, data, type) {
        clearTimeout(tooltipTimeout);
        isTooltipActive = true;

        let tooltipContent = `<div class="tooltip-title">${data.title}</div>`;

        if (data.subtitle) {
            tooltipContent += `<div class="tooltip-subtitle">${data.subtitle}</div>`;
        }

        if (data.description) {
            tooltipContent += `<div class="tooltip-description">${data.description}</div>`;
        }

        if (data.details && data.details.length > 0) {
            tooltipContent += '<div class="tooltip-details">';
            data.details.forEach(detail => {
                tooltipContent += `<div class="tooltip-detail">• ${detail}</div>`;
            });
            tooltipContent += '</div>';
        }

        tooltip.innerHTML = tooltipContent;
        tooltip.className = `tooltip show ${type}-tooltip`;
        positionTooltip(event.target);
    }

    function hideTooltip() {
        isTooltipActive = false;
        tooltipTimeout = setTimeout(() => {
            if (!isTooltipActive) {
                tooltip.className = 'tooltip';
            }
        }, 100);
    }

    function positionTooltip(target) {
        const rect = target.getBoundingClientRect();
        const viewportWidth = window.innerWidth;
        const viewportHeight = window.innerHeight;

        // Make tooltip visible for measurement
        tooltip.style.visibility = 'hidden';
        tooltip.style.display = 'block';
        tooltip.style.position = 'fixed';
        tooltip.style.maxWidth = '400px';

        // Force reflow
        tooltip.offsetHeight;

        const tooltipRect = tooltip.getBoundingClientRect();
        tooltip.style.visibility = '';

        // Calculate position (prefer above target)
        let left = rect.left + (rect.width / 2) - (tooltipRect.width / 2);
        let top = rect.top - tooltipRect.height - 15;

        // Adjust horizontal position
        if (left < 15) {
            left = 15;
        } else if (left + tooltipRect.width > viewportWidth - 15) {
            left = viewportWidth - tooltipRect.width - 15;
        }

        // Adjust vertical position
        if (top < 15) {
            top = rect.bottom + 15;
        }

        if (top + tooltipRect.height > viewportHeight - 15) {
            top = viewportHeight - tooltipRect.height - 15;
        }

        tooltip.style.left = left + 'px';
        tooltip.style.top = top + 'px';
    }

    // Keep tooltip visible when hovering over it
    tooltip.addEventListener('mouseenter', () => {
        clearTimeout(tooltipTimeout);
        isTooltipActive = true;
    });

    tooltip.addEventListener('mouseleave', () => {
        hideTooltip();
    });
}

// Add smooth scrolling between truth cards
function initializeTruthNavigation() {
    const truthCards = document.querySelectorAll('.truth-card');

    truthCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(50px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';

        // Stagger the appearance
        setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 200);
    });
}

// Intersection Observer for revealing cards on scroll
function initializeScrollReveal() {
    const observerOptions = {
        threshold: 0.2,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    document.querySelectorAll('.truth-card').forEach(card => {
        observer.observe(card);
    });
}

// Add keyboard navigation
function initializeKeyboardNavigation() {
    const truthNodes = document.querySelectorAll('.truth-node, .central-node');
    const truthCards = document.querySelectorAll('.truth-card');

    document.addEventListener('keydown', (e) => {
        if (e.key >= '1' && e.key <= '4') {
            const truthNumber = parseInt(e.key);
            const targetCard = truthCards[truthNumber - 1];
            if (targetCard) {
                targetCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
                targetCard.focus();
            }
        }
    });
}

// Enhanced tooltip styles
function addTooltipStyles() {
    const style = document.createElement('style');
    style.textContent = `
        .tooltip {
            position: fixed;
            background: rgba(0, 0, 0, 0.95);
            color: white;
            padding: 20px;
            border-radius: 12px;
            font-size: 14px;
            pointer-events: none;
            z-index: 9999;
            opacity: 0;
            max-width: 400px;
            text-align: left;
            border: 2px solid rgba(255, 255, 255, 0.3);
            box-shadow: 0 8px 32px rgba(0, 0, 0, 0.6);
            backdrop-filter: blur(10px);
            display: none;
            line-height: 1.6;
        }

        .tooltip.show {
            opacity: 1;
            display: block;
        }

        .tooltip-title {
            font-weight: bold;
            font-size: 18px;
            margin-bottom: 8px;
            color: #FFD100;
        }

        .tooltip-subtitle {
            font-size: 14px;
            margin-bottom: 12px;
            opacity: 0.9;
            font-style: italic;
        }

        .tooltip-description {
            font-size: 15px;
            margin-bottom: 12px;
            color: #e0e0e0;
        }

        .tooltip-details {
            margin-top: 12px;
        }

        .tooltip-detail {
            font-size: 13px;
            margin: 6px 0;
            padding-left: 8px;
            color: #d0d0d0;
            line-height: 1.5;
        }

        .central-tooltip {
            background: linear-gradient(135deg, #8B0000, #FF6B35);
        }

        .truth1-tooltip {
            background: linear-gradient(135deg, #e74c3c, #c0392b);
        }

        .truth2-tooltip {
            background: linear-gradient(135deg, #f39c12, #e67e22);
        }

        .truth3-tooltip {
            background: linear-gradient(135deg, #27ae60, #229954);
        }

        .truth4-tooltip {
            background: linear-gradient(135deg, #8e44ad, #7d3c98);
        }
    `;
    document.head.appendChild(style);
}

// Initialize everything when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    console.log('Four Noble Truths page loaded');

    addTooltipStyles();
    initializeTruthMindmap();
    initializeTruthNavigation();
    initializeScrollReveal();
    initializeKeyboardNavigation();

    // Add accessibility improvements
    document.querySelectorAll('.truth-card').forEach((card, index) => {
        card.setAttribute('tabindex', '0');
        card.setAttribute('role', 'article');
        card.setAttribute('aria-label', `Sự thật thứ ${index + 1}`);
    });

    console.log('Four Noble Truths initialization complete');
});

// Initialize mindfulness tooltips
function initializeMindfulnessTooltips() {
    const mindfulnessTerms = document.querySelectorAll('.mindfulness-term');

    // Mindfulness definition data
    const mindfulnessData = {
        title: 'Mindfulness',
        definition: 'Mindfulness là khả năng có mặt đầy đủ và nhận thức về bản thân cũng như môi trường xung quanh mà không bị choáng ngợp. Nó giúp bạn phát triển sự tự tin và cải thiện sức khỏe tâm lý.',
        benefits: [
            'Giảm căng thẳng và lo âu',
            'Cải thiện sự tập trung và chú ý',
            'Tăng cường cảm giác hạnh phúc',
            'Phát triển sự tự tin và tự nhận thức',
            'Cải thiện chất lượng giấc ngủ',
            'Tăng khả năng điều chỉnh cảm xúc'
        ],
        practices: [
            'Chú ý đến hơi thở',
            'Thực hiện thiền định hàng ngày',
            'Sống chánh niệm trong từng khoảnh khắc',
            'Quan sát cảm xúc mà không phán xét'
        ]
    };

    mindfulnessTerms.forEach(term => {
        term.addEventListener('mouseenter', (e) => {
            showMindfulnessTooltip(e, mindfulnessData);
        });

        term.addEventListener('mouseleave', () => {
            hideMindfulnessTooltip();
        });

        term.addEventListener('focus', (e) => {
            showMindfulnessTooltip(e, mindfulnessData);
        });

        term.addEventListener('blur', () => {
            hideMindfulnessTooltip();
        });
    });

    function showMindfulnessTooltip(event, data) {
        // Create or get existing tooltip
        let tooltip = document.querySelector('.mindfulness-tooltip');
        if (!tooltip) {
            tooltip = document.createElement('div');
            tooltip.className = 'tooltip mindfulness-tooltip show';
            document.body.appendChild(tooltip);
        }

        // Build tooltip content
        let tooltipContent = `
            <div class="tooltip-title">${data.title}</div>
            <div class="mindfulness-content">${data.definition}</div>

            <div class="mindfulness-benefits">
                <h4>Lợi ích của Mindfulness:</h4>
                ${data.benefits.map(benefit => `<div class="benefit-item">${benefit}</div>`).join('')}
            </div>

            <div class="mindfulness-practice">
                <h4>Cách thực hành:</h4>
                ${data.practices.map(practice => `<div class="benefit-item">${practice}</div>`).join('')}
            </div>
        `;

        tooltip.innerHTML = tooltipContent;
        tooltip.className = 'tooltip mindfulness-tooltip show';

        // Position tooltip
        positionMindfulnessTooltip(tooltip, event.target);
    }

    function hideMindfulnessTooltip() {
        const tooltip = document.querySelector('.mindfulness-tooltip');
        if (tooltip) {
            tooltip.className = 'tooltip mindfulness-tooltip';
            setTimeout(() => {
                if (tooltip && tooltip.className.includes('mindfulness-tooltip') && !tooltip.className.includes('show')) {
                    tooltip.remove();
                }
            }, 300);
        }
    }

    function positionMindfulnessTooltip(tooltip, target) {
        const rect = target.getBoundingClientRect();
        const viewportWidth = window.innerWidth;
        const viewportHeight = window.innerHeight;

        // Make tooltip visible for measurement
        tooltip.style.visibility = 'hidden';
        tooltip.style.display = 'block';
        tooltip.style.position = 'fixed';
        tooltip.style.maxWidth = '450px';

        // Force reflow
        tooltip.offsetHeight;

        const tooltipRect = tooltip.getBoundingClientRect();
        tooltip.style.visibility = '';

        // Calculate position (prefer above target)
        let left = rect.left + (rect.width / 2) - (tooltipRect.width / 2);
        let top = rect.top - tooltipRect.height - 15;

        // Adjust horizontal position
        if (left < 15) {
            left = 15;
        } else if (left + tooltipRect.width > viewportWidth - 15) {
            left = viewportWidth - tooltipRect.width - 15;
        }

        // Adjust vertical position
        if (top < 15) {
            top = rect.bottom + 15;
        }

        if (top + tooltipRect.height > viewportHeight - 15) {
            top = viewportHeight - tooltipRect.height - 15;
        }

        tooltip.style.left = left + 'px';
        tooltip.style.top = top + 'px';
    }
}

// Add smooth page transitions
window.addEventListener('beforeunload', () => {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.3s ease';
});