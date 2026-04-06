import { useInView } from '../hooks/useInView'

export function Reveal({ children, className = '', delayClass = '' }) {
  const [ref, inView] = useInView()
  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-y-0 ${
        inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-7'
      } ${delayClass} ${className}`}
    >
      {children}
    </div>
  )
}
