import { motion } from 'framer-motion';

const GlassCard = ({ title, subtitle, children, variant = 'default' }) => {
  return (
    <motion.section className={`glass-card glass-${variant}`} whileHover={{ scale: 1.01 }}>
      <div className="glass-card-head">
        <h4>{title}</h4>
        <span>{subtitle}</span>
      </div>
      <div className="glass-card-body">{children}</div>
    </motion.section>
  );
};

export default GlassCard;
