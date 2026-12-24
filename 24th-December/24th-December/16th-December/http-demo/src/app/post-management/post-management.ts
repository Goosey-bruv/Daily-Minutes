import { Component, inject, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { PostService, Post } from '../post-service';

@Component({
  selector: 'app-post-management',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './post-management.html'
})
export class PostManagement implements OnInit {
  private postService = inject(PostService);

  // Signals for reactive UI state
  posts = signal<Post[]>([]);
  selectedPost = signal<Post | null>(null);
  statusMessage = signal<string>('');
  errorMessage = signal<string>('');

  searchId: number | null = null;
  title = '';
  body = '';
  editingId: number | null = null;

  ngOnInit(): void {
    this.loadAllPosts();
  }

  // 1. Retrieve all posts
  loadAllPosts(): void {
    this.errorMessage.set('');
    this.postService.getPosts().subscribe({
      next: (data) => {
        // Displaying first 10 for readability; remove .slice(0, 10) to show all 100
        this.posts.set(data.slice(0, 10));
        this.statusMessage.set('Loaded posts.');
      },
      error: () => this.errorMessage.set('Failed to fetch posts.')
    });
  }

  // 2 & 6. Retrieve a post by ID + handle invalid post ID
  fetchById(): void {
    this.selectedPost.set(null);
    this.errorMessage.set('');
    this.statusMessage.set('');

    if (!this.searchId || this.searchId <= 0) {
      this.errorMessage.set('Invalid Post ID: Please enter a positive number (1–100).');
      return;
    }

    this.postService.getPostById(this.searchId).subscribe({
      next: (post) => {
        this.selectedPost.set(post);
      },
      error: (err) => {
        if (err.status === 404) {
          this.errorMessage.set(`Post with ID ${this.searchId} was not found (404).`);
        } else {
          this.errorMessage.set('Error retrieving post.');
        }
      }
    });
  }

  // 3 & 4. Create or Update a post
  savePost(): void {
    if (!this.title.trim() || !this.body.trim()) {
      this.errorMessage.set('Title and body are required.');
      return;
    }

    this.errorMessage.set('');
    const payload: Post = { title: this.title, body: this.body, userId: 1 };

    if (this.editingId !== null) {
      // Update existing post
      const id = this.editingId;
      this.postService.updatePost(id, { ...payload, id }).subscribe({
        next: (updated) => {
          this.posts.update(list =>
            list.map(p => (p.id === id ? { ...p, title: updated.title, body: updated.body } : p))
          );
          this.statusMessage.set(`Updated post #${id}.`);
          this.resetForm();
        },
        error: () => this.errorMessage.set(`Failed to update post #${id}.`)
      });
    } else {
      // Create new post
      this.postService.createPost(payload).subscribe({
        next: (created) => {
          const newPost = { ...created, id: Date.now() }; // Unique local ID for @for tracking
          this.posts.update(list => [newPost, ...list]);
          this.statusMessage.set('Created new post.');
          this.resetForm();
        },
        error: () => this.errorMessage.set('Failed to create post.')
      });
    }
  }

  startEdit(post: Post): void {
    this.editingId = post.id ?? null;
    this.title = post.title;
    this.body = post.body;
  }

  // 5. Delete a post
  removePost(id?: number): void {
    if (!id) return;
    this.errorMessage.set('');

    this.postService.deletePost(id).subscribe({
      next: () => {
        this.posts.update(list => list.filter(p => p.id !== id));
        this.statusMessage.set(`Deleted post #${id}.`);
      },
      error: () => this.errorMessage.set(`Failed to delete post #${id}.`)
    });
  }

  resetForm(): void {
    this.editingId = null;
    this.title = '';
    this.body = '';
  }
}
