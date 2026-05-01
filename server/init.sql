-- ============================================
-- 党群服务中心 SaaS 平台 - 数据库初始化脚本
-- ============================================

CREATE DATABASE IF NOT EXISTS party_saas DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE party_saas;

-- 系统表：租户
CREATE TABLE IF NOT EXISTS sys_tenant (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100) NOT NULL,
  contact_name VARCHAR(50) DEFAULT '',
  contact_phone VARCHAR(20) DEFAULT '',
  address VARCHAR(255) DEFAULT '',
  business_license VARCHAR(50) DEFAULT '',
  status ENUM('active','disabled','pending') DEFAULT 'pending',
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- 系统表：角色
CREATE TABLE IF NOT EXISTS sys_role (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(50) NOT NULL,
  code VARCHAR(50) NOT NULL UNIQUE,
  description VARCHAR(255) DEFAULT '',
  tenant_id INT,
  permissions JSON,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- 系统表：用户
CREATE TABLE IF NOT EXISTS sys_user (
  id INT PRIMARY KEY AUTO_INCREMENT,
  username VARCHAR(50) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  nickname VARCHAR(50) DEFAULT '',
  avatar VARCHAR(255) DEFAULT '',
  phone VARCHAR(20) DEFAULT '',
  email VARCHAR(100) DEFAULT '',
  tenant_id INT,
  role_id INT DEFAULT 0,
  role_name VARCHAR(50) DEFAULT '',
  status ENUM('active','disabled') DEFAULT 'active',
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (tenant_id) REFERENCES sys_tenant(id) ON DELETE SET NULL
);

-- 业务表：课程
CREATE TABLE IF NOT EXISTS biz_course (
  id INT PRIMARY KEY AUTO_INCREMENT,
  tenant_id INT NOT NULL,
  title VARCHAR(200) NOT NULL,
  cover VARCHAR(500) DEFAULT '',
  description TEXT,
  category VARCHAR(50) DEFAULT '',
  price INT DEFAULT 0,
  status ENUM('draft','published','offline') DEFAULT 'draft',
  is_public TINYINT(1) DEFAULT 0,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (tenant_id) REFERENCES sys_tenant(id) ON DELETE CASCADE
);

-- 业务表：商品
CREATE TABLE IF NOT EXISTS biz_product (
  id INT PRIMARY KEY AUTO_INCREMENT,
  tenant_id INT NOT NULL,
  name VARCHAR(200) NOT NULL,
  cover VARCHAR(500) DEFAULT '',
  description TEXT,
  category VARCHAR(50) DEFAULT '',
  price INT DEFAULT 0,
  stock INT DEFAULT 0,
  status ENUM('on','off') DEFAULT 'on',
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (tenant_id) REFERENCES sys_tenant(id) ON DELETE CASCADE
);

-- 业务表：订单
CREATE TABLE IF NOT EXISTS biz_order (
  id INT PRIMARY KEY AUTO_INCREMENT,
  order_no VARCHAR(30) NOT NULL UNIQUE,
  tenant_id INT NOT NULL,
  user_id INT NOT NULL,
  user_name VARCHAR(50) DEFAULT '',
  items JSON,
  total_amount INT DEFAULT 0,
  pay_amount INT DEFAULT 0,
  status ENUM('pending','paid','verified','refunded','cancelled') DEFAULT 'pending',
  pay_time DATETIME,
  verify_time DATETIME,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (tenant_id) REFERENCES sys_tenant(id) ON DELETE CASCADE
);

-- 业务表：场地
CREATE TABLE IF NOT EXISTS biz_venue (
  id INT PRIMARY KEY AUTO_INCREMENT,
  tenant_id INT NOT NULL,
  name VARCHAR(100) NOT NULL,
  address VARCHAR(255) DEFAULT '',
  capacity INT DEFAULT 0,
  facilities VARCHAR(500) DEFAULT '',
  cover VARCHAR(500) DEFAULT '',
  status ENUM('available','maintenance') DEFAULT 'available',
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (tenant_id) REFERENCES sys_tenant(id) ON DELETE CASCADE
);

-- 业务表：场地时段
CREATE TABLE IF NOT EXISTS biz_venue_time_slot (
  id INT PRIMARY KEY AUTO_INCREMENT,
  venue_id INT NOT NULL,
  date DATE NOT NULL,
  start_time VARCHAR(10) NOT NULL,
  end_time VARCHAR(10) NOT NULL,
  status ENUM('available','booked','locked') DEFAULT 'available',
  order_id INT,
  FOREIGN KEY (venue_id) REFERENCES biz_venue(id) ON DELETE CASCADE
);

-- 业务表：核销记录
CREATE TABLE IF NOT EXISTS biz_verification (
  id INT PRIMARY KEY AUTO_INCREMENT,
  order_id INT NOT NULL,
  order_no VARCHAR(30) NOT NULL,
  qr_code VARCHAR(100) NOT NULL,
  verified_by INT NOT NULL,
  verified_by_name VARCHAR(50) DEFAULT '',
  verified_at DATETIME,
  status ENUM('pending','verified','expired') DEFAULT 'pending'
);

-- 业务表：党群活动
CREATE TABLE IF NOT EXISTS biz_party_activity (
  id INT PRIMARY KEY AUTO_INCREMENT,
  tenant_id INT NOT NULL,
  title VARCHAR(200) NOT NULL,
  type ENUM('meeting','lesson','volunteer','feedback') NOT NULL,
  description TEXT,
  location VARCHAR(200) DEFAULT '',
  start_time DATETIME NOT NULL,
  end_time DATETIME NOT NULL,
  max_participants INT DEFAULT 0,
  current_participants INT DEFAULT 0,
  status ENUM('upcoming','ongoing','completed','cancelled') DEFAULT 'upcoming',
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- 业务表：时间银行记录
CREATE TABLE IF NOT EXISTS biz_time_bank_record (
  id INT PRIMARY KEY AUTO_INCREMENT,
  user_id INT NOT NULL,
  user_name VARCHAR(50) DEFAULT '',
  activity_id INT NOT NULL,
  activity_title VARCHAR(200) DEFAULT '',
  hours FLOAT DEFAULT 0,
  check_in_time DATETIME NOT NULL
);

-- ============================================
-- 初始化数据
-- ============================================

-- 默认角色
INSERT INTO sys_role (id, name, code, description, tenant_id, permissions) VALUES
(1, '超级管理员', 'SUPER_ADMIN', '系统最高权限', NULL, '["*"]'),
(2, '平台员工', 'PLATFORM_STAFF', '平台运营人员', NULL, '["dashboard","tenant:manage","user:manage"]'),
(3, '机构管理员', 'ORG_ADMIN', '服务机构管理员', NULL, '["course:manage","product:manage","order:manage","venue:manage","party:activity"]'),
(4, '机构员工', 'ORG_STAFF', '服务机构普通员工', NULL, '["verify:manage"]')
ON DUPLICATE KEY UPDATE name=VALUES(name);

-- 默认租户
INSERT INTO sys_tenant (id, name, contact_name, contact_phone, address, status) VALUES
(1, '阳光社区服务中心', '张主任', '13800000001', '阳光街道1号', 'active'),
(2, '红旗街道党群中心', '李书记', '13800000002', '红旗路88号', 'active'),
(3, '和平社区活动中心', '王站长', '13800000003', '和平大道66号', 'active')
ON DUPLICATE KEY UPDATE name=VALUES(name);

-- 超级管理员（密码：admin123，bcrypt 加密）
-- 注意：首次启动时 NestJS 会自动创建，此 SQL 仅备用
INSERT INTO sys_user (username, password, nickname, role_id, role_name, status) VALUES
('admin', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', '超级管理员', 1, '超级管理员', 'active')
ON DUPLICATE KEY UPDATE username=VALUES(username);
