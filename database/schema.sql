
CREATE DATABASE IF NOT EXISTS sharesphere;
USE sharesphere;

-- 1. USERS
CREATE TABLE IF NOT EXISTS users (
    user_id INT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    phone VARCHAR(20),
    address TEXT,
    profile_image VARCHAR(255),
    is_admin BOOLEAN DEFAULT FALSE,
    account_status ENUM('active', 'blocked') DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2. ORGANIZATIONS
CREATE TABLE IF NOT EXISTS organizations (
    organization_id INT AUTO_INCREMENT PRIMARY KEY,
    organization_name VARCHAR(150) NOT NULL,
    description TEXT,
    address TEXT,
    contact_email VARCHAR(150),
    owner_user_id INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (owner_user_id)
        REFERENCES users(user_id) ON DELETE SET NULL
);

-- 3. RESOURCES
CREATE TABLE IF NOT EXISTS resources (
    resource_id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(150) NOT NULL,
    description TEXT,
    category VARCHAR(80),
    quantity INT DEFAULT 1,
    availability_status ENUM('available', 'unavailable', 'shared')
        DEFAULT 'available',
    provider_user_id INT,
    organization_id INT,
    location VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (provider_user_id)
        REFERENCES users(user_id) ON DELETE SET NULL,
    FOREIGN KEY (organization_id)
        REFERENCES organizations(organization_id) ON DELETE SET NULL
);

-- 4. RESOURCE REQUESTS
CREATE TABLE IF NOT EXISTS resource_requests (
    request_id INT AUTO_INCREMENT PRIMARY KEY,
    requester_user_id INT NOT NULL,
    resource_id INT,
    title VARCHAR(150) NOT NULL,
    description TEXT,
    quantity_needed INT DEFAULT 1,
    request_status ENUM('pending', 'approved', 'fulfilled', 'rejected')
        DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (requester_user_id)
        REFERENCES users(user_id) ON DELETE CASCADE,
    FOREIGN KEY (resource_id)
        REFERENCES resources(resource_id) ON DELETE SET NULL
);

-- 5. HELP REQUESTS
CREATE TABLE IF NOT EXISTS help_requests (
    help_request_id INT AUTO_INCREMENT PRIMARY KEY,
    requester_user_id INT NOT NULL,
    title VARCHAR(150) NOT NULL,
    description TEXT,
    category VARCHAR(80),
    location VARCHAR(255),
    request_status ENUM('open', 'in_progress', 'completed', 'closed')
        DEFAULT 'open',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (requester_user_id)
        REFERENCES users(user_id) ON DELETE CASCADE
);

-- 6. HELP OFFERS
CREATE TABLE IF NOT EXISTS help_offers (
    help_offer_id INT AUTO_INCREMENT PRIMARY KEY,
    help_request_id INT NOT NULL,
    offerer_user_id INT NOT NULL,
    message TEXT,
    offer_status ENUM('pending', 'accepted', 'rejected')
        DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (help_request_id)
        REFERENCES help_requests(help_request_id) ON DELETE CASCADE,
    FOREIGN KEY (offerer_user_id)
        REFERENCES users(user_id) ON DELETE CASCADE
);

-- 7. OPPORTUNITIES
CREATE TABLE IF NOT EXISTS opportunities (
    opportunity_id INT AUTO_INCREMENT PRIMARY KEY,
    organization_id INT,
    created_by INT,
    title VARCHAR(150) NOT NULL,
    description TEXT,
    location VARCHAR(255),
    opportunity_date DATE,
    opportunity_status ENUM('open', 'closed', 'completed')
        DEFAULT 'open',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (organization_id)
        REFERENCES organizations(organization_id) ON DELETE SET NULL,
    FOREIGN KEY (created_by)
        REFERENCES users(user_id) ON DELETE SET NULL
);

-- 8. APPLICATIONS
CREATE TABLE IF NOT EXISTS applications (
    application_id INT AUTO_INCREMENT PRIMARY KEY,
    opportunity_id INT NOT NULL,
    user_id INT NOT NULL,
    application_message TEXT,
    application_status ENUM('pending', 'accepted', 'rejected')
        DEFAULT 'pending',
    applied_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE (opportunity_id, user_id),
    FOREIGN KEY (opportunity_id)
        REFERENCES opportunities(opportunity_id) ON DELETE CASCADE,
    FOREIGN KEY (user_id)
        REFERENCES users(user_id) ON DELETE CASCADE
);

-- 9. COMMUNITY ISSUES
CREATE TABLE IF NOT EXISTS community_issues (
    issue_id INT AUTO_INCREMENT PRIMARY KEY,
    reporter_user_id INT,
    title VARCHAR(150) NOT NULL,
    description TEXT,
    category VARCHAR(80),
    location VARCHAR(255),
    issue_status ENUM('reported', 'under_review', 'resolved', 'rejected')
        DEFAULT 'reported',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (reporter_user_id)
        REFERENCES users(user_id) ON DELETE SET NULL
);

-- 10. NOTIFICATIONS
CREATE TABLE IF NOT EXISTS notifications (
    notification_id INT AUTO_INCREMENT PRIMARY KEY,
    recipient_user_id INT NOT NULL,
    message TEXT NOT NULL,
    notification_type VARCHAR(60),
    is_read BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (recipient_user_id)
        REFERENCES users(user_id) ON DELETE CASCADE
);

-- 11. CONTENT REPORTS
CREATE TABLE IF NOT EXISTS content_reports (
    report_id INT AUTO_INCREMENT PRIMARY KEY,
    reporter_user_id INT NOT NULL,
    content_type VARCHAR(50) NOT NULL,
    content_id INT NOT NULL,
    reason TEXT NOT NULL,
    report_status ENUM('pending', 'reviewed', 'dismissed', 'action_taken')
        DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (reporter_user_id)
        REFERENCES users(user_id) ON DELETE CASCADE
);

SHOW TABLES;
