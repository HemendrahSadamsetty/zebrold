
export default function DeepMindPage() {
  return (
    <div className="flex w-full flex-col bg-background text-foreground">
      <section className="flex min-h-[calc(100vh-64px)] flex-1 flex-col items-center justify-center p-6 text-center md:p-10">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center space-y-4">
            <h1 className="text-5xl font-extralight tracking-tight sm:text-6xl md:text-7xl/none">
              Zebrold DeepMind
            </h1>
            <p className="max-w-[700px] text-muted-foreground md:text-lg">
              Learn about our cutting-edge research in artificial general intelligence.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
