// Fahad M. Hassan - Cybersecurity Portfolio JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Security Risk Assessment Tool
    const assessmentForm = document.getElementById('assessment-form');
    const assessmentResult = document.getElementById('assessment-result');
    const assessmentOutput = document.getElementById('assessment-output');

    if (assessmentForm) {
        assessmentForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const orgType = document.getElementById('org-type').value.trim();
            const mainConcern = document.getElementById('main-concern').value.trim();
            
            if (!orgType || !mainConcern) {
                alert('Please fill in both fields to generate a risk assessment.');
                return;
            }
            
            generateRiskAssessment(orgType, mainConcern);
        });
    }

    function generateRiskAssessment(orgType, mainConcern) {
        // Show the result section
        if (assessmentResult) {
            assessmentResult.style.display = 'block';
            
            // Show loading state
            if (assessmentOutput) {
                assessmentOutput.innerHTML = '<p style="text-align: center; color: #4A90E2;">🔍 Analyzing security risks...</p>';
                
                // Simulate analysis delay and then show results
                setTimeout(() => {
                    const assessment = createSecurityAssessment(orgType, mainConcern);
                    assessmentOutput.innerHTML = assessment;
                }, 1500);
            }
        }
    }

    function createSecurityAssessment(orgType, mainConcern) {
        // Risk scoring based on organization type
        const orgRisks = {
            'financial': { base: 85, threats: ['APT attacks', 'Regulatory compliance', 'Data breaches'] },
            'healthcare': { base: 90, threats: ['Ransomware', 'Patient data theft', 'Medical device vulnerabilities'] },
            'technology': { base: 80, threats: ['IP theft', 'Supply chain attacks', 'Zero-day exploits'] },
            'government': { base: 95, threats: ['Nation-state attacks', 'Espionage', 'Critical infrastructure threats'] },
            'retail': { base: 75, threats: ['Payment card fraud', 'Customer data breaches', 'E-commerce attacks'] },
            'education': { base: 70, threats: ['Student data privacy', 'Research theft', 'Phishing campaigns'] }
        };

        // Determine organization category
        let orgCategory = 'general';
        let riskLevel = 65;
        let specificThreats = ['Malware infections', 'Phishing attacks', 'Insider threats'];

        for (const [key, value] of Object.entries(orgRisks)) {
            if (orgType.toLowerCase().includes(key) || 
                orgType.toLowerCase().includes(key.substring(0, key.length - 1))) {
                orgCategory = key;
                riskLevel = value.base;
                specificThreats = value.threats;
                break;
            }
        }

        // Adjust risk based on main concern
        const concernAdjustments = {
            'breach': 10, 'ransomware': 15, 'insider': 8, 'phishing': 5,
            'malware': 7, 'compliance': 12, 'data': 10, 'attack': 8
        };

        for (const [concern, adjustment] of Object.entries(concernAdjustments)) {
            if (mainConcern.toLowerCase().includes(concern)) {
                riskLevel += adjustment;
                break;
            }
        }

        // Cap the risk level
        riskLevel = Math.min(riskLevel, 100);

        // Generate recommendations
        const recommendations = generateRecommendations(orgCategory, mainConcern, riskLevel);

        // Risk level classification
        let riskClass = 'moderate';
        let riskColor = '#4A90E2';
        if (riskLevel >= 85) {
            riskClass = 'high';
            riskColor = '#e74c3c';
        } else if (riskLevel >= 70) {
            riskClass = 'elevated';
            riskColor = '#f39c12';
        } else if (riskLevel < 50) {
            riskClass = 'low';
            riskColor = '#27ae60';
        }

        return `
            <div style="color: ${riskColor}; font-size: 24px; font-weight: bold; margin-bottom: 16px; text-align: center;">
                🛡️ Risk Level: ${riskLevel}/100 (${riskClass.toUpperCase()})
            </div>
            
            <div style="text-align: left;">
                <h5 style="color: #333; margin-bottom: 8px;">Analysis for ${orgType}</h5>
                <p style="margin-bottom: 16px;"><strong>Primary Concern:</strong> ${mainConcern}</p>
                
                <h5 style="color: #333; margin-bottom: 8px;">Top Threats for Your Sector:</h5>
                <ul style="margin-bottom: 16px;">
                    ${specificThreats.map(threat => `<li style="margin-bottom: 4px;">${threat}</li>`).join('')}
                </ul>
                
                <h5 style="color: #333; margin-bottom: 8px;">Recommended Security Measures:</h5>
                <ul style="margin-bottom: 20px;">
                    ${recommendations.map(rec => `<li style="margin-bottom: 4px;">${rec}</li>`).join('')}
                </ul>
                
                <div style="margin-top: 20px; padding: 16px; background: #f8f9fa; border-radius: 6px; border-left: 4px solid ${riskColor};">
                    <strong>Next Steps:</strong> Contact me for a comprehensive security assessment and implementation roadmap tailored to your organization's specific needs.
                </div>
            </div>
        `;
    }

    function generateRecommendations(orgCategory, concern, riskLevel) {
        const baseRecommendations = [
            'Implement multi-factor authentication across all systems',
            'Conduct regular security awareness training for employees',
            'Deploy endpoint detection and response (EDR) solutions',
            'Establish incident response procedures and team'
        ];

        const specificRecommendations = {
            'financial': [
                'Ensure PCI DSS compliance for payment processing',
                'Implement real-time fraud detection systems',
                'Deploy network segmentation for critical systems'
            ],
            'healthcare': [
                'Secure medical devices with proper network isolation',
                'Implement HIPAA-compliant data encryption',
                'Deploy specialized healthcare security solutions'
            ],
            'technology': [
                'Secure software development lifecycle (SDLC)',
                'Implement code signing and integrity verification',
                'Deploy advanced threat protection for IP assets'
            ],
            'government': [
                'Implement zero-trust network architecture',
                'Deploy classified information protection systems',
                'Conduct regular penetration testing'
            ]
        };

        let recommendations = [...baseRecommendations];
        
        if (specificRecommendations[orgCategory]) {
            recommendations = recommendations.concat(specificRecommendations[orgCategory]);
        }

        // Add concern-specific recommendations
        if (concern.toLowerCase().includes('ransomware')) {
            recommendations.push('Implement immutable backup solutions');
            recommendations.push('Deploy anti-ransomware detection tools');
        }
        
        if (concern.toLowerCase().includes('insider')) {
            recommendations.push('Implement privileged access management (PAM)');
            recommendations.push('Deploy user behavior analytics (UBA)');
        }

        if (concern.toLowerCase().includes('breach') || concern.toLowerCase().includes('data')) {
            recommendations.push('Implement data loss prevention (DLP) solutions');
            recommendations.push('Deploy database activity monitoring');
        }

        // Return top 5-6 most relevant recommendations
        return recommendations.slice(0, 6);
    }

    // Enhanced Skills Section Animations - Fixed Progress Bars
    function initializeSkillsAnimations() {
        // Progress bar animations with Intersection Observer - FIXED
        const progressBars = document.querySelectorAll('.progress-fill');
        const skillBadges = document.querySelectorAll('.skill-badge');
        const skillCategories = document.querySelectorAll('.skill-category');

        // Intersection Observer for progress bars - IMPROVED
        const progressObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const progressBar = entry.target;
                    const progress = parseInt(progressBar.getAttribute('data-progress'), 10);
                    
                    // FIXED: Ensure correct width calculation and timing
                    setTimeout(() => {
                        // Force reflow to ensure proper animation
                        progressBar.offsetHeight;
                        
                        // Set the width with proper percentage
                        progressBar.style.width = progress + '%';
                        progressBar.classList.add('animated');
                        
                        // Add visual feedback for completion
                        setTimeout(() => {
                            progressBar.style.boxShadow = '0 2px 8px rgba(74, 144, 226, 0.3)';
                        }, 1800);
                        
                    }, Math.random() * 300 + 100); // Reduced random delay for consistency
                    
                    // Unobserve after animation
                    progressObserver.unobserve(progressBar);
                }
            });
        }, {
            threshold: 0.1, // Reduced threshold for earlier triggering
            rootMargin: '0px 0px -20px 0px' // Reduced margin for earlier triggering
        });

        // Observe all progress bars
        progressBars.forEach(bar => {
            // FIXED: Ensure initial state is properly set
            bar.style.width = '0%';
            bar.style.transition = 'width 2s ease-out, box-shadow 0.3s ease';
            progressObserver.observe(bar);
        });

        // Enhanced skill badge interactions
        skillBadges.forEach((badge, index) => {
            // Add staggered entrance animation
            badge.style.opacity = '0';
            badge.style.transform = 'translateY(20px)';
            
            setTimeout(() => {
                badge.style.transition = 'all 0.6s ease-out';
                badge.style.opacity = '1';
                badge.style.transform = 'translateY(0)';
            }, index * 50);

            // Enhanced hover effects
            badge.addEventListener('mouseenter', function() {
                this.style.transform = 'translateY(-3px) scale(1.05)';
                this.style.boxShadow = '0 8px 25px rgba(74, 144, 226, 0.4)';
                
                // Add ripple effect
                const ripple = document.createElement('span');
                ripple.style.cssText = `
                    position: absolute;
                    border-radius: 50%;
                    background: rgba(255, 255, 255, 0.3);
                    transform: scale(0);
                    animation: ripple 0.6s linear;
                    pointer-events: none;
                `;
                
                const rect = this.getBoundingClientRect();
                const size = Math.max(rect.width, rect.height);
                ripple.style.width = ripple.style.height = size + 'px';
                ripple.style.left = '50%';
                ripple.style.top = '50%';
                ripple.style.marginLeft = -size/2 + 'px';
                ripple.style.marginTop = -size/2 + 'px';
                
                this.style.position = 'relative';
                this.appendChild(ripple);
                
                setTimeout(() => {
                    if (ripple.parentNode) {
                        ripple.remove();
                    }
                }, 600);
            });

            badge.addEventListener('mouseleave', function() {
                this.style.transform = 'translateY(0) scale(1)';
                this.style.boxShadow = '0 1px 3px rgba(0, 0, 0, 0.1)';
            });

            // Click animation
            badge.addEventListener('click', function() {
                this.style.transform = 'scale(0.95)';
                setTimeout(() => {
                    this.style.transform = 'translateY(-3px) scale(1.05)';
                }, 150);
            });
        });

        // Skill category animations
        const categoryObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                    }, index * 200);
                    categoryObserver.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.2
        });

        skillCategories.forEach(category => {
            category.style.opacity = '0';
            category.style.transform = 'translateY(30px)';
            category.style.transition = 'all 0.8s ease-out';
            categoryObserver.observe(category);
        });

        // Add ripple animation keyframes
        if (!document.querySelector('#skills-animations')) {
            const style = document.createElement('style');
            style.id = 'skills-animations';
            style.textContent = `
                @keyframes ripple {
                    to {
                        transform: scale(4);
                        opacity: 0;
                    }
                }
                
                @keyframes pulse {
                    0%, 100% { transform: scale(1); }
                    50% { transform: scale(1.05); }
                }
                
                .skill-badge.pulse {
                    animation: pulse 2s infinite;
                }
                
                @keyframes progressGlow {
                    0%, 100% { box-shadow: 0 2px 8px rgba(74, 144, 226, 0.3); }
                    50% { box-shadow: 0 2px 15px rgba(74, 144, 226, 0.5); }
                }
                
                .progress-fill.animated {
                    animation: progressGlow 3s ease-in-out infinite;
                }
            `;
            document.head.appendChild(style);
        }
    }

    // Category skill hover effects
    function initializeCategorySkills() {
        const categorySkills = document.querySelectorAll('.category-skill');
        
        categorySkills.forEach(skill => {
            skill.addEventListener('mouseenter', function() {
                this.style.transform = 'scale(1.1) translateY(-2px)';
                this.style.boxShadow = '0 4px 12px rgba(74, 144, 226, 0.3)';
            });
            
            skill.addEventListener('mouseleave', function() {
                this.style.transform = 'scale(1) translateY(0)';
                this.style.boxShadow = 'none';
            });
        });
    }

    // Project button interactions - Enhanced
    const projectButtons = document.querySelectorAll('.project-btn');
    projectButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            const projectCard = this.closest('.project-card');
            const projectName = projectCard.querySelector('.project-name').textContent;
            
            // Enhanced visual feedback
            this.style.transform = 'scale(0.95)';
            this.style.boxShadow = '0 2px 8px rgba(74, 144, 226, 0.3)';
            
            setTimeout(() => {
                this.style.transform = 'scale(1)';
                this.style.boxShadow = 'none';
            }, 150);

            // Show project modal
            showProjectModal(projectName, this.textContent);
        });
    });

    function showProjectModal(projectName, buttonText) {
        const projectDetails = {
            'ThreatHunter Pro': {
                description: 'Advanced AI-powered threat detection system built with Python and machine learning frameworks. Features real-time threat identification, behavioral analysis, and automated response capabilities. This system processes millions of security events daily and uses advanced algorithms to distinguish between legitimate activities and potential threats.',
                technologies: ['Python', 'TensorFlow', 'Scikit-learn', 'SIEM Integration', 'REST APIs', 'Docker', 'Elasticsearch'],
                achievements: ['95% threat detection accuracy', '60% reduction in false positives', 'Real-time analysis of 1M+ events/day', 'Integration with 15+ security tools']
            },
            'Network Security Audit': {
                description: 'Comprehensive penetration testing methodology combining automated tools with manual verification techniques. Covers network infrastructure, web applications, wireless security, and social engineering assessments. This approach ensures thorough coverage of all attack vectors.',
                technologies: ['Nmap', 'Metasploit', 'Burp Suite', 'Wireshark', 'Custom Python scripts', 'OWASP ZAP', 'Nessus'],
                achievements: ['150+ vulnerabilities discovered', '78% improvement in security posture', 'Zero false positives in critical findings', 'Compliance with OWASP Top 10']
            },
            'Security Tools': {
                description: 'Collection of custom cybersecurity tools and automation scripts for threat hunting, vulnerability assessment, and incident response. These open-source contributions help security professionals automate routine tasks and improve their security operations efficiency.',
                technologies: ['Python', 'Bash scripting', 'PowerShell', 'Docker', 'GitHub Actions', 'SQL', 'RegEx'],
                achievements: ['500+ GitHub stars', '50+ security tools developed', 'Used by 100+ security professionals', 'Featured in security conferences']
            }
        };

        const project = projectDetails[projectName];
        if (!project) return;

        // Remove any existing modals
        const existingModal = document.querySelector('.project-modal');
        if (existingModal) {
            existingModal.remove();
        }

        // Create modal with enhanced animations
        const modal = document.createElement('div');
        modal.className = 'project-modal';
        modal.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0,0,0,0.8);
            z-index: 1000;
            display: flex;
            align-items: center;
            justify-content: center;
            animation: modalFadeIn 0.3s ease-out;
            backdrop-filter: blur(5px);
        `;

        modal.innerHTML = `
            <div class="modal-content" style="
                background: white;
                padding: 32px;
                border-radius: 12px;
                max-width: 600px;
                margin: 20px;
                max-height: 80vh;
                overflow-y: auto;
                position: relative;
                animation: modalSlideIn 0.4s ease-out;
                box-shadow: 0 20px 40px rgba(0,0,0,0.3);
            ">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px;">
                    <h3 style="margin: 0; color: #333; font-size: 24px; font-weight: 600;">${projectName}</h3>
                    <button class="close-modal" style="
                        background: none;
                        border: none;
                        font-size: 28px;
                        cursor: pointer;
                        color: #666;
                        width: 40px;
                        height: 40px;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        border-radius: 50%;
                        transition: all 0.2s ease;
                    " onmouseover="this.style.background='#f0f0f0'" onmouseout="this.style.background='none'">&times;</button>
                </div>
                
                <p style="color: #666; line-height: 1.6; margin-bottom: 20px; font-size: 16px;">${project.description}</p>
                
                <h4 style="color: #333; margin-bottom: 12px; font-size: 18px;">Technologies Used:</h4>
                <div style="display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 20px;">
                    ${project.technologies.map(tech => `
                        <span style="
                            background: #4A90E2;
                            color: white;
                            padding: 6px 12px;
                            border-radius: 16px;
                            font-size: 14px;
                            font-weight: 500;
                            animation: techBadgeSlide 0.5s ease-out;
                        ">${tech}</span>
                    `).join('')}
                </div>
                
                <h4 style="color: #333; margin-bottom: 12px; font-size: 18px;">Key Achievements:</h4>
                <ul style="color: #666; line-height: 1.6; margin-bottom: 24px;">
                    ${project.achievements.map(achievement => `<li style="margin-bottom: 8px;">✅ ${achievement}</li>`).join('')}
                </ul>
                
                <div style="text-align: center;">
                    <button class="close-btn" style="
                        background: #4A90E2;
                        color: white;
                        border: none;
                        padding: 12px 24px;
                        border-radius: 6px;
                        font-size: 16px;
                        font-weight: 500;
                        cursor: pointer;
                        transition: all 0.2s ease;
                    " onmouseover="this.style.background='#357ABD'" onmouseout="this.style.background='#4A90E2'">Close</button>
                </div>
            </div>
        `;

        // Add enhanced animation styles
        if (!document.querySelector('#modal-animations')) {
            const style = document.createElement('style');
            style.id = 'modal-animations';
            style.textContent = `
                @keyframes modalFadeIn {
                    from { opacity: 0; }
                    to { opacity: 1; }
                }
                @keyframes modalSlideIn {
                    from { transform: translateY(-50px) scale(0.9); opacity: 0; }
                    to { transform: translateY(0) scale(1); opacity: 1; }
                }
                @keyframes techBadgeSlide {
                    from { transform: translateX(-20px); opacity: 0; }
                    to { transform: translateX(0); opacity: 1; }
                }
            `;
            document.head.appendChild(style);
        }

        document.body.appendChild(modal);

        // Close modal event listeners
        const closeModalBtn = modal.querySelector('.close-modal');
        const closeBtn = modal.querySelector('.close-btn');
        
        const closeModal = () => {
            modal.style.animation = 'modalFadeIn 0.3s ease-out reverse';
            setTimeout(() => {
                if (modal.parentNode) {
                    modal.remove();
                }
            }, 300);
        };

        if (closeModalBtn) closeModalBtn.addEventListener('click', closeModal);
        if (closeBtn) closeBtn.addEventListener('click', closeModal);

        // Close on outside click
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                closeModal();
            }
        });

        // Close on escape key
        const escapeHandler = (e) => {
            if (e.key === 'Escape') {
                closeModal();
                document.removeEventListener('keydown', escapeHandler);
            }
        };
        document.addEventListener('keydown', escapeHandler);
    }

    // Smooth scrolling for internal links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Enhanced scroll-based animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe elements for scroll animations
    const animatedElements = document.querySelectorAll('.project-card, .job, .education-item, .tool-card');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        observer.observe(el);
    });

    // Initialize all enhanced features
    setTimeout(() => {
        initializeSkillsAnimations();
        initializeCategorySkills();
        
        // Initialize staggered animations for existing elements
        animatedElements.forEach((el, index) => {
            setTimeout(() => {
                el.style.opacity = '1';
                el.style.transform = 'translateY(0)';
            }, index * 100);
        });
    }, 500);

    // Contact link interactions
    const contactLinks = document.querySelectorAll('.contact-item a');
    contactLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // Add click animation
            this.style.transform = 'scale(0.98)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 150);
        });
    });

    // Add periodic pulse effect to random skill badges
    function addPeriodicPulse() {
        const badges = document.querySelectorAll('.skill-badge');
        setInterval(() => {
            // Remove existing pulse
            badges.forEach(badge => badge.classList.remove('pulse'));
            
            // Add pulse to random badge
            if (badges.length > 0) {
                const randomBadge = badges[Math.floor(Math.random() * badges.length)];
                randomBadge.classList.add('pulse');
                
                setTimeout(() => {
                    randomBadge.classList.remove('pulse');
                }, 2000);
            }
        }, 5000);
    }

    // Start periodic effects after page load
    setTimeout(addPeriodicPulse, 3000);

    console.log('🔒 Fahad M. Hassan Cybersecurity Portfolio loaded successfully!');
    console.log('✅ Security Risk Assessment Tool initialized');
    console.log('✅ Enhanced Skills Section with fixed progress bars initialized');
    console.log('✅ Interactive badges and progress bars ready');
    console.log('✅ Project modals initialized');
    console.log('✅ All interactive features ready');
});