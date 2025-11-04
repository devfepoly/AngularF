import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
    selector: 'app-header',
    standalone: true,
    imports: [CommonModule, RouterLink],
    templateUrl: './header.component.html',
    styleUrls: ['./header.component.css']
})
export class HeaderComponent {
    isMenuOpen = signal(false);
    isSearchOpen = signal(false);
    searchQuery = signal('');

    navItems = [
        { label: 'iPhone 15', link: '/iphone-15' },
        { label: 'iPhone 15 Pro', link: '/iphone-15-pro' },
        { label: 'iPhone 14', link: '/iphone-14' },
        { label: 'Phụ kiện', link: '/accessories' },
        { label: 'Hỗ trợ', link: '/support' }
    ];

    toggleMenu() {
        this.isMenuOpen.update(value => !value);
    }

    toggleSearch() {
        this.isSearchOpen.update(value => !value);
        if (!this.isSearchOpen()) {
            this.searchQuery.set('');
        }
    }

    onSearch(event: Event) {
        const input = event.target as HTMLInputElement;
        this.searchQuery.set(input.value);
    }
}
