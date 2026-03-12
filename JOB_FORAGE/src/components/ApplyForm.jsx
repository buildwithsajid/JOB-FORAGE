import { useForm } from 'react-hook-form';
import { useState } from 'react';
import { FiCheckCircle, FiX } from 'react-icons/fi';

export default function ApplyForm({ job, onClose }) {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Form handling: Validation + controlled inputs + mock submit
  const onSubmit = (data) => {
    setIsSubmitting(true);
    // Simulate API delay
    setTimeout(() => {
      console.log('Form submitted successfully:', data);
      setIsSubmitting(false);
      setIsSuccess(true);
      // Close modal after success
      setTimeout(() => {
        onClose();
      }, 3000);
    }, 1500);
  };

  if (isSuccess) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
        <div className="glass-card max-w-md w-full p-8 text-center animate-pulse">
          <FiCheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold mb-2 dark:text-white">Application Sent!</h2>
          <p className="text-slate-600 dark:text-slate-300">
            Your application for {job.title} at {job.company} has been submitted successfully.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm overflow-y-auto">
      <div className="glass-card max-w-2xl w-full p-6 md:p-8 my-8 relative">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white rounded-full bg-slate-100 dark:bg-slate-800 transition-colors"
        >
          <FiX className="w-5 h-5" />
        </button>

        <h2 className="text-2xl font-bold mb-2 dark:text-white">Apply for {job.title}</h2>
        <p className="text-slate-600 dark:text-slate-400 mb-6 border-b border-slate-200 dark:border-slate-700 pb-4">
          {job.company} • {job.location}
        </p>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Full Name *</label>
              <input 
                {...register("name", { required: "Name is required" })} 
                className="glass-input" 
                placeholder="John Doe"
              />
              {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
            </div>
            
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Email *</label>
              <input 
                type="email"
                {...register("email", { 
                  required: "Email is required",
                  pattern: { value: /^\S+@\S+$/i, message: "Invalid email format" }
                })} 
                className="glass-input" 
                placeholder="john@example.com"
              />
              {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Phone *</label>
              <input 
                {...register("phone", { required: "Phone number is required" })} 
                className="glass-input" 
                placeholder="+91 9876543210"
              />
              {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone.message}</p>}
            </div>
            
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">LinkedIn Profile</label>
              <input 
                {...register("linkedin")} 
                className="glass-input" 
                placeholder="https://linkedin.com/in/johndoe"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Resume Upload *</label>
            <input 
              type="file" 
              {...register("resume", { required: "Resume is required" })} 
              className="glass-input file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-primary/10 file:text-primary hover:file:bg-primary/20"
              accept=".pdf,.doc,.docx"
            />
            {errors.resume && <p className="text-red-500 text-xs mt-1">{errors.resume.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Cover Letter</label>
            <textarea 
              {...register("coverLetter")} 
              className="glass-input h-32 resize-none" 
              placeholder="Tell us why you are a great fit for this role..."
            />
          </div>

          <div className="pt-4 flex justify-end space-x-4">
            <button 
              type="button" 
              onClick={onClose}
              className="px-6 py-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors font-medium cursor-pointer border border-transparent"
            >
              Cancel
            </button>
            <button 
              type="submit" 
              disabled={isSubmitting}
              className="px-6 py-2 rounded-xl bg-primary hover:bg-blue-600 text-white shadow-lg transition-all active:scale-95 flex items-center justify-center font-medium disabled:opacity-70 disabled:cursor-not-allowed cursor-pointer"
            >
              {isSubmitting ? (
                <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
              ) : "Submit Application"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
