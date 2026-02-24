import React from "react";
import { motion } from "motion/react";
import Button from "@/app/components/shared/Button";

interface SubPageHeaderAction {
  label: React.ReactNode;
  onClick: () => void;
}

interface SubPageHeaderProps {
  title: string;
  subtitle: string;
  action?: SubPageHeaderAction;
}

const SubPageHeader = ({ title, subtitle, action }: SubPageHeaderProps) => (
  <motion.header
    initial={{ opacity: 0, y: -20 }}
    animate={{ opacity: 1, y: 0 }}
    className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12"
  >
    <div>
      <h1 className="text-5xl font-serif font-bold bg-gradient-to-br from-stone-900 via-stone-800 to-stone-700 dark:from-white dark:via-stone-100 dark:to-stone-300 bg-clip-text text-transparent tracking-tight">
        {title}
      </h1>
      <p className="text-stone-500 mt-2 text-lg">{subtitle}</p>
    </div>
    {action && (
      <Button onClick={action.onClick} className="h-14 px-8">
        {action.label}
      </Button>
    )}
  </motion.header>
);

export default SubPageHeader;
