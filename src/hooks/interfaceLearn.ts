type State = 'initialized' | 'processing' | 'succeeded' | 'failed' | 'super';

interface Pipeline<T extends State> {
    state: T;
    start(this: Pipeline<'initialized'> | Pipeline<'super'>): void;
    finish(this: Pipeline<'processing'> | Pipeline<'super'>): void;
    retry(this: Pipeline<'failed'> | Pipeline<'super'>): void;
}

class PipelineManager<T extends State> implements Pipeline<T> {
    state: T;
    constructor(state: T) { this.state = state; }

    start(this: Pipeline<"initialized"> | Pipeline<'super'>) { console.log('start'); }
    finish(this: Pipeline<"processing"> | Pipeline<'super'>) { console.log('finish'); }
    retry(this: Pipeline<"failed"> | Pipeline<'super'>) { console.log('retry'); }
}

const pManager = new PipelineManager('super');
pManager.start();
pManager.retry();
pManager.finish();