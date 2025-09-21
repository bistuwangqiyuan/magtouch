-- MagTouch 数据库表结构
-- 磁力数据表
CREATE TABLE IF NOT EXISTS magnetic_data (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    probe_id INTEGER NOT NULL CHECK (probe_id IN (1, 2, 3)),
    x_value FLOAT NOT NULL,
    y_value FLOAT NOT NULL,
    z_value FLOAT NOT NULL,
    scalar_value FLOAT NOT NULL,
    timestamp TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    is_dangerous BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 用户反馈表
CREATE TABLE IF NOT EXISTS feedback (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    subject TEXT NOT NULL,
    message TEXT NOT NULL,
    status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'processing', 'resolved')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 探头配置表
CREATE TABLE IF NOT EXISTS probe_config (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    probe_id INTEGER UNIQUE NOT NULL CHECK (probe_id IN (1, 2, 3)),
    name TEXT NOT NULL,
    location TEXT,
    is_active BOOLEAN DEFAULT TRUE,
    calibration_factor FLOAT DEFAULT 1.0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 危险阈值配置表
CREATE TABLE IF NOT EXISTS danger_threshold (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    threshold_percentage FLOAT DEFAULT 20.0,
    is_enabled BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 创建索引以提高查询性能
CREATE INDEX IF NOT EXISTS idx_magnetic_data_probe_id ON magnetic_data(probe_id);
CREATE INDEX IF NOT EXISTS idx_magnetic_data_timestamp ON magnetic_data(timestamp);
CREATE INDEX IF NOT EXISTS idx_magnetic_data_scalar_value ON magnetic_data(scalar_value);
CREATE INDEX IF NOT EXISTS idx_magnetic_data_is_dangerous ON magnetic_data(is_dangerous);
CREATE INDEX IF NOT EXISTS idx_feedback_status ON feedback(status);
CREATE INDEX IF NOT EXISTS idx_feedback_created_at ON feedback(created_at);

-- 启用行级安全策略
ALTER TABLE magnetic_data ENABLE ROW LEVEL SECURITY;
ALTER TABLE feedback ENABLE ROW LEVEL SECURITY;
ALTER TABLE probe_config ENABLE ROW LEVEL SECURITY;
ALTER TABLE danger_threshold ENABLE ROW LEVEL SECURITY;

-- 创建策略允许匿名用户读取磁力数据
CREATE POLICY "Allow anonymous read access to magnetic_data" ON magnetic_data
    FOR SELECT USING (true);

-- 创建策略允许匿名用户插入磁力数据
CREATE POLICY "Allow anonymous insert access to magnetic_data" ON magnetic_data
    FOR INSERT WITH CHECK (true);

-- 创建策略允许匿名用户读取探头配置
CREATE POLICY "Allow anonymous read access to probe_config" ON probe_config
    FOR SELECT USING (true);

-- 创建策略允许匿名用户读取危险阈值配置
CREATE POLICY "Allow anonymous read access to danger_threshold" ON danger_threshold
    FOR SELECT USING (true);

-- 创建策略允许匿名用户插入反馈
CREATE POLICY "Allow anonymous insert access to feedback" ON feedback
    FOR INSERT WITH CHECK (true);

-- 创建策略允许匿名用户读取反馈
CREATE POLICY "Allow anonymous read access to feedback" ON feedback
    FOR SELECT USING (true);

-- 插入默认探头配置
INSERT INTO probe_config (probe_id, name, location) VALUES
(1, '探头1', '位置A'),
(2, '探头2', '位置B'),
(3, '探头3', '位置C')
ON CONFLICT (probe_id) DO NOTHING;

-- 插入默认危险阈值配置
INSERT INTO danger_threshold (threshold_percentage, is_enabled) VALUES
(20.0, true)
ON CONFLICT DO NOTHING;

-- 创建函数计算合成标量
CREATE OR REPLACE FUNCTION calculate_scalar_value(x_val FLOAT, y_val FLOAT, z_val FLOAT)
RETURNS FLOAT AS $$
BEGIN
    RETURN SQRT(x_val * x_val + y_val * y_val + z_val * z_val);
END;
$$ LANGUAGE plpgsql;

-- 创建触发器自动计算合成标量
CREATE OR REPLACE FUNCTION update_scalar_value()
RETURNS TRIGGER AS $$
BEGIN
    NEW.scalar_value := calculate_scalar_value(NEW.x_value, NEW.y_value, NEW.z_value);
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_update_scalar_value
    BEFORE INSERT OR UPDATE ON magnetic_data
    FOR EACH ROW
    EXECUTE FUNCTION update_scalar_value();

-- 创建函数检测危险点
CREATE OR REPLACE FUNCTION detect_dangerous_points()
RETURNS VOID AS $$
DECLARE
    avg_scalar FLOAT;
    threshold_percent FLOAT;
    threshold_value FLOAT;
BEGIN
    -- 获取平均标量值
    SELECT AVG(scalar_value) INTO avg_scalar FROM magnetic_data 
    WHERE created_at > NOW() - INTERVAL '1 hour';
    
    -- 获取危险阈值百分比
    SELECT threshold_percentage INTO threshold_percent FROM danger_threshold 
    WHERE is_enabled = true LIMIT 1;
    
    -- 计算阈值
    threshold_value := avg_scalar * (1 + threshold_percent / 100);
    
    -- 更新危险点标记
    UPDATE magnetic_data 
    SET is_dangerous = (scalar_value > threshold_value)
    WHERE created_at > NOW() - INTERVAL '1 hour';
END;
$$ LANGUAGE plpgsql;
